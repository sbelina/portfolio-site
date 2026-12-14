/**
 * The living field's weather, asked of this site's own Worker (worker/conditions.ts), never of a weather service
 * directly. A shared location is rounded here to two decimals (about a kilometer) before it leaves the browser,
 * used for one request and not kept. Every answer is checked; anything unexpected counts as unavailable.
 */
import type { Observation } from '../construction/living-field'

export type WeatherQuery = { place: 'madison' } | { lat: number; lon: number }
export type WeatherResult =
  | { status: 'observed'; place: string; station: string; observedAt: string; stale: boolean; observation: Observation }
  | { status: 'unsupported' | 'unavailable' }

export const roundCoordinate = (value: number) => Math.round(value * 100) / 100
export const conditionsPath = '/api/conditions'

export function conditionsUrl(query: WeatherQuery) {
  if ('place' in query) return `${conditionsPath}?place=${query.place}`
  return `${conditionsPath}?lat=${roundCoordinate(query.lat).toFixed(2)}&lon=${roundCoordinate(query.lon).toFixed(2)}`
}

const reading = (value: unknown) => value === null || (typeof value === 'number' && Number.isFinite(value)) ? value as number | null : undefined

/** Validates the Worker's answer; anything else is `unavailable`. */
export function parseConditions(body: unknown): WeatherResult {
  const answer = body && typeof body === 'object' ? body as Record<string, unknown> : {}
  if (answer.status === 'unsupported') return { status: 'unsupported' }
  if (answer.status !== 'observed') return { status: 'unavailable' }
  const temperatureC = reading(answer.temperatureC), humidityPercent = reading(answer.humidityPercent), windKmh = reading(answer.windKmh)
  const { place, station, observedAt, stale } = answer
  if (temperatureC === undefined || humidityPercent === undefined || windKmh === undefined || typeof place !== 'string' || typeof station !== 'string' || !/^[A-Z0-9]{3,8}$/.test(station) || typeof observedAt !== 'string' || !Number.isFinite(Date.parse(observedAt)) || typeof stale !== 'boolean') return { status: 'unavailable' }
  return { status: 'observed', place: place.slice(0, 40), station, observedAt, stale, observation: { temperatureC, humidityPercent, windKmh } }
}

export async function requestConditions(query: WeatherQuery, signal: AbortSignal): Promise<WeatherResult> {
  try {
    const response = await fetch(conditionsUrl(query), { signal, headers: { Accept: 'application/json' }, credentials: 'omit' })
    return parseConditions(await response.json())
  } catch (error) {
    if (signal.aborted) throw error
    return { status: 'unavailable' }
  }
}

/** The status line: place, source, whether the reading is recent, when it was taken (UTC) and the temperature. */
export function describeObservation(result: Extract<WeatherResult, { status: 'observed' }>) {
  const when = result.observedAt.slice(0, 16).replace('T', ' ')
  const celsius = result.observation.temperatureC
  const temperature = celsius === null ? 'temperature not reported' : `${celsius < 0 ? '−' : ''}${Math.abs(celsius)} °C`
  return `${result.place} · NWS ${result.stale ? 'older observation' : 'observation'}, station ${result.station}, ${when} UTC · ${temperature}`
}
