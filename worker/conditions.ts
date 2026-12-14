/**
 * /api/conditions: the current weather that shapes the homepage's living field (src/design/LivingField.tsx). The
 * browser asks this site, never a weather service, so the visitor's address and location never reach a third party.
 *
 * Source: the US National Weather Service API (api.weather.gov), public data. Two questions only:
 * - `?place=madison`: the latest observation at Madison's station (KMSN);
 * - `?lat=..&lon=..`: a location the visitor chose to share, already rounded in the browser to two decimals (about
 *   a kilometer) and rounded again here; NWS finds the nearest station. Outside NWS coverage the answer is
 *   `unsupported`, never someone else's weather.
 *
 * Bounds: GET or HEAD only; exact parameter formats; every upstream request times out after 4 seconds and must come
 * back from api.weather.gov in the expected shape; at most three upstream requests per question; grid and station
 * lookups are cached for a day and observations for ten minutes at the edge, so repeated visits do not reach NWS.
 * Privacy: nothing is logged or stored beyond that cache, whose keys hold only the rounded coordinates; no cookies.
 * Values are normalized to °C, % and km/h; a value the station did not report, or reported in another unit, is null.
 */
export type ConditionsAnswer =
  | { status: 'observed'; place: string; station: string; observedAt: string; stale: boolean; temperatureC: number | null; humidityPercent: number | null; windKmh: number | null; source: string }
  | { status: 'unsupported' | 'unavailable' | 'invalid'; place?: string }

export type ConditionsDeps = { fetch: typeof fetch; cache?: Pick<Cache, 'match' | 'put'>; now?: () => number }

const API = 'https://api.weather.gov/'
/** NWS asks every client to identify itself; this names the application only. */
const USER_AGENT = 'living-field-weather/1.0'
const TIMEOUT_MS = 4000
const STALE_MS = 3 * 3600_000
export const places = { madison: { label: 'Madison', station: 'KMSN' } } as const
const coordinate = /^-?\d{1,3}(\.\d{1,2})?$/

const json = (body: ConditionsAnswer, status: number, cache: string) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex' } })

class Upstream extends Error { constructor(readonly status: number) { super(`upstream ${status}`) } }

/** One upstream GET to api.weather.gov, cached at the edge for `ttl` seconds. */
async function upstream(url: string, ttl: number, deps: ConditionsDeps): Promise<unknown> {
  if (!url.startsWith(API)) throw new Upstream(0)
  const key = new Request(url)
  const hit = await deps.cache?.match(key)
  if (hit) return hit.json()
  const response = await deps.fetch(url, { headers: { Accept: 'application/geo+json', 'User-Agent': USER_AGENT }, signal: AbortSignal.timeout(TIMEOUT_MS) })
  if (!response.ok) throw new Upstream(response.status)
  const text = await response.text()
  if (text.length > 200_000) throw new Upstream(0)
  const body = JSON.parse(text)
  await deps.cache?.put(key, new Response(text, { headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${ttl}` } }))
  return body
}

const record = (value: unknown): Record<string, unknown> | null => value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null

/** A quantity in exactly the expected unit, or null. */
function quantity(properties: Record<string, unknown>, key: string, unit: string): number | null {
  const value = record(properties[key])
  return value && value.unitCode === unit && typeof value.value === 'number' && Number.isFinite(value.value) ? value.value : null
}

async function observation(station: string, place: string, deps: ConditionsDeps): Promise<ConditionsAnswer> {
  const source = `${API}stations/${station}/observations/latest`
  const properties = record(record(await upstream(source, 600, deps))?.properties)
  const observedAt = typeof properties?.timestamp === 'string' ? properties.timestamp : ''
  if (!properties || !Number.isFinite(Date.parse(observedAt))) return { status: 'unavailable', place }
  const temperatureC = quantity(properties, 'temperature', 'wmoUnit:degC'), humidityPercent = quantity(properties, 'relativeHumidity', 'wmoUnit:percent'), windKmh = quantity(properties, 'windSpeed', 'wmoUnit:km_h-1')
  if (temperatureC === null && humidityPercent === null && windKmh === null) return { status: 'unavailable', place }
  const round = (value: number | null) => value === null ? null : Math.round(value * 10) / 10
  return { status: 'observed', place, station, observedAt: new Date(observedAt).toISOString(), stale: (deps.now?.() ?? Date.now()) - Date.parse(observedAt) > STALE_MS, temperatureC: round(temperatureC), humidityPercent: round(humidityPercent), windKmh: round(windKmh), source }
}

async function nearestStation(lat: number, lon: number, deps: ConditionsDeps): Promise<string | null> {
  let point: unknown
  try { point = await upstream(`${API}points/${lat.toFixed(2)},${lon.toFixed(2)}`, 86400, deps) }
  catch (error) { if (error instanceof Upstream && (error.status === 404 || error.status === 400)) return null; throw error }
  const stations = record(record(point)?.properties)?.observationStations
  if (typeof stations !== 'string' || !stations.startsWith(API)) return null
  const features = record(await upstream(stations, 86400, deps))?.features
  const id = Array.isArray(features) ? record(record(features[0])?.properties)?.stationIdentifier : undefined
  return typeof id === 'string' && /^[A-Z0-9]{3,8}$/.test(id) ? id : null
}

export async function handleConditions(request: Request, deps: ConditionsDeps): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } })
  const response = await answer(request, deps)
  return request.method === 'HEAD' ? new Response(null, { status: response.status, headers: response.headers }) : response
}

async function answer(request: Request, deps: ConditionsDeps): Promise<Response> {
  const params = new URL(request.url).searchParams
  const keys = [...params.keys()].sort().join(',')
  try {
    if (keys === 'place') {
      const place = places[params.get('place') as keyof typeof places]
      if (!place) return json({ status: 'invalid' }, 400, 'no-store')
      const answer = await observation(place.station, place.label, deps)
      return json(answer, answer.status === 'observed' ? 200 : 503, answer.status === 'observed' ? 'public, max-age=300' : 'no-store')
    }
    if (keys === 'lat,lon') {
      const [latText, lonText] = [params.get('lat')!, params.get('lon')!]
      const lat = Number(latText), lon = Number(lonText)
      if (!coordinate.test(latText) || !coordinate.test(lonText) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return json({ status: 'invalid' }, 400, 'no-store')
      const station = await nearestStation(Math.round(lat * 100) / 100, Math.round(lon * 100) / 100, deps)
      if (!station) return json({ status: 'unsupported', place: 'Your area' }, 200, 'private, max-age=300')
      const answer = await observation(station, 'Your area', deps)
      return json(answer, answer.status === 'observed' ? 200 : 503, answer.status === 'observed' ? 'private, max-age=300' : 'no-store')
    }
    return json({ status: 'invalid' }, 400, 'no-store')
  } catch {
    // A timeout, a refused or malformed upstream answer: the field keeps its own conditions.
    return json({ status: 'unavailable' }, 503, 'no-store')
  }
}
