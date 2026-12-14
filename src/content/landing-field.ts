import { atlasDescription, foundationPages, menuDestinations, observatoryMembers, workCollectionDescription } from './site-map'

/**
 * The homepage's living field (PC-EX-01 living-field candidate, owner-authored 12 December 2026; integrated 13
 * December). Everything a reader is told about the field is here; the geometry is in src/construction/living-field.ts.
 *
 * The destinations are not written here: they are the menu (site-map.ts), plus the one section member the owner's
 * candidate marks (the Atlas of Inquiry), each described by its page's approved search description. A destination
 * keeps its stable id. The only relationship stated between destinations is navigation membership, read from
 * `observatoryMembers`; every other line in the field is art.
 */
export type FieldDestination = { id: string; href: string; label: string; experimental: boolean; description: string }
export type StatedMembership = { from: string; to: string; kind: 'contains'; rationale: string }

/** Section members marked in the field besides the menu (owner's candidate, 12 December). */
export const fieldMembers = ['/lab/atlas/'] as const

const memberLabels: Record<(typeof fieldMembers)[number], { id: string; label: string; description: string }> = {
  '/lab/atlas/': { id: 'atlas', label: 'Atlas of Inquiry', description: atlasDescription },
}

const descriptions = (caseCount: number): Record<string, string> => ({
  investigations: workCollectionDescription(caseCount),
  practice: foundationPages.practice.description,
  writing: foundationPages.writing.description,
  observatory: foundationPages.observatory.description,
  about: foundationPages.about.description,
  collaborate: foundationPages.work.description,
  contact: foundationPages.contact.description,
})

/** The field's destinations, in menu order then members: what a keyboard or screen reader meets, in that order. */
export function fieldDestinations(caseCount: number): FieldDestination[] {
  const described = descriptions(caseCount)
  const menu = menuDestinations.map(({ id, href, label, ...rest }) => ({ id, href, label, experimental: 'experimental' in rest && !!rest.experimental, description: described[id] }))
  const members = fieldMembers.map(href => ({ href, experimental: true, ...memberLabels[href] }))
  const all = [...menu, ...members]
  const missing = all.filter(destination => !destination.description)
  if (missing.length) throw new Error(`field destinations without a description: ${missing.map(destination => destination.id).join(', ')}`)
  return all
}

/** Navigation membership between field destinations: the only relationship the field states. Directed, section to member. */
export function statedMemberships(destinations: readonly FieldDestination[]): StatedMembership[] {
  const byHref = new Map(destinations.map(destination => [destination.href, destination]))
  const section = byHref.get('/lab/')
  if (!section) return []
  return observatoryMembers.flatMap(href => {
    const member = byHref.get(href)
    return member ? [{ from: section.id, to: member.id, kind: 'contains' as const, rationale: `${member.label} is one of the ${section.label} pages.` }] : []
  })
}

export const fieldLensIds = ['structure', 'relationships', 'conditions', 'time', 'knowledge'] as const
export type FieldLens = (typeof fieldLensIds)[number]

/** Lens names and lines, from the owner's candidate; flagged for owner review where they were adapted (13 December). */
export const fieldLenses: Readonly<Record<FieldLens, { label: string; detail: string }>> = {
  structure: { label: 'Structure', detail: 'Spatial and material form: distinct systems develop within overlapping environments.' },
  relationships: { label: 'Relationships', detail: 'Straight lines with arrows are relationships the site states. The curved trajectories are art.' },
  conditions: { label: 'Conditions', detail: 'Atmospheric density, directional flow, and weather-responsive substance.' },
  time: { label: 'Time', detail: 'Independent local rates and trailing forms show different temporal behavior.' },
  knowledge: { label: 'Knowledge', detail: 'Registered destinations and their contexts stay put as the field develops.' },
}

/** A lens's line; the Relationships lens also names each stated relationship, in its direction. */
export const lensDetail = (lens: FieldLens, stated: readonly StatedMembership[]) => lens !== 'relationships' ? fieldLenses[lens].detail
  : stated.length ? `${fieldLenses.relationships.detail} Stated here: ${stated.map(link => link.rationale).join(' ')}` : 'No relationship between these destinations is stated. The curved trajectories are art.'

export const fieldCopy = {
  label: (count: number) => `FIG · Living systems, ${count} destinations marked · an expressive model, not data`,
  canvas: 'Living field: three overlapping systems of moving filaments, with the site’s destinations marked. Use the arrow keys to turn the view. The links beside it go to the same places.',
  still: 'Three overlapping systems of fine colored filaments and dust on a dark ground, with the site’s destinations marked as points of light.',
  destinations: 'Destinations in the field',
  bypass: 'Skip past the field',
  hint: 'Explore a point. Change your lens. Follow a relationship.',
  lenses: 'Lenses of understanding',
  orientation: { kind: 'Field orientation', title: 'The field is yours to explore.', text: 'Point to or focus a destination to see what it is; follow its link to go there. Drag the field, or use the arrow keys on it, to change the view.' },
  pointKind: 'Destination',
  memberOf: (section: string) => `Part of ${section}.`,
  status: 'Same destinations in every lens; the form keeps changing.',
  slow: 'Motion paused: this device draws the field slowly. Press Play to try again.',
  reduced: 'Motion is off, as this device asks. Drag the field, rotate it or change the lens to see it differently.',
  weather: {
    idle: 'The field uses its own conditions until weather is requested',
    madison: 'Madison weather',
    local: 'Use my location',
    fallback: 'Madison · weather unavailable; the field uses its own conditions',
    requesting: (place: string) => `${place} · requesting conditions`,
    waiting: 'Waiting for location permission',
    denied: 'Location not shared · Madison instead',
    unsupported: 'No US weather station for this location · the field uses its own conditions',
    // Corrected 13 December (PC-WD-04 §8): the Worker's edge cache keys a station lookup by the rounded coordinates for
    // up to a day, so “not stored” overstated it. New copy, flagged for owner review.
    note: 'Weather changes the field’s motion and color; it predicts nothing. A shared location is rounded to about a kilometer and used to find the nearest weather station. The rounded coordinates can stay in this site’s edge cache for up to a day; no cookies are set and no log of them is written.',
  },
} as const
