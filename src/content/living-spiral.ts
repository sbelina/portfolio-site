import type { SpiralLens, ZoneId } from '../construction/living-spiral'
import { domainNames, domainOrder } from './field-studies'

/**
 * Words for the living spiral specimen (/system/living-spiral/, noindex; 13 December 2026). The headline's words and
 * the three zone names are the owner's, approved for public use on 13 December; everything else here is new copy,
 * flagged for owner review (docs/codex/DEC-13-LIVING-SPIRAL.md), including where the headline's accent falls and which
 * zone each destination sits in.
 */

/** The owner's governing headline (13 December 2026), verbatim; the accent on “possible” is a proposal. */
export const spiralHeadline = 'I investigate what exists, how we understand it, and what else is ==possible==.'
export const zoneNames = domainNames
export const zoneOrder = domainOrder

/**
 * Proposed, pending owner review: which zone each destination sits in. The site's evidence (the case studies) and
 * its author (About) are what exists; the practice and the writing are how it is understood; the experiments, the
 * Atlas, working together and getting in touch are what else is possible. Change a line here and the figure follows.
 */
export const spiralZones: Readonly<Record<string, ZoneId>> = {
  investigations: 'exists', about: 'exists',
  practice: 'understand', writing: 'understand',
  observatory: 'possible', atlas: 'possible', collaborate: 'possible', contact: 'possible',
}

export const zoneDescriptions: Readonly<Record<ZoneId, string>> = {
  exists: 'Situations as they are: the records, conditions and experiences an investigation starts from.',
  understand: 'The methods, evidence and explanations through which people and institutions make sense of a situation.',
  possible: 'The decisions, changes and collaborations that a better understanding opens up.',
}

export const spiralLensCopy: Readonly<Record<SpiralLens, { label: string; detail: string }>> = {
  structure: { label: 'Structure', detail: 'Form and material: what exists in the bed below, the structures of understanding through the middle, what else is possible opening above.' },
  paths: { label: 'Paths', detail: 'Two curated reading paths through the case studies, rising in order; the arrow marks each path’s direction. Choose a path to label its cases.' },
  relationships: { label: 'Relationships', detail: 'Straight lines with arrows are relationships the site states. Everything curved is art.' },
  conditions: { label: 'Conditions', detail: 'Density, drift and color answer to the weather; they predict nothing.' },
  time: { label: 'Time', detail: 'Trails show where the strands and the rising material were a moment ago. Each part keeps its own rate.' },
}

export const spiralCopy = {
  kicker: 'Construction specimen S1 · 13 December 2026 · for owner review, not the homepage',
  studiesLink: 'The three studies it is built from',
  label: 'FIG · S1 Living spiral · an expressive model, not data · zones proposed for review',
  still: 'A spiral of fine spectral and silver lines rising out of a dense bed of material, gathering to a waist, passing through graduated rings and opening at the top, with the site’s destinations marked as ringed points.',
  canvas: 'Living spiral: material rising from a dense bed through graduated rings and opening at the top, with the site’s destinations marked. Use the arrow keys to turn the view. The links on it, and the lists after it, go to the same places.',
  bypass: 'Skip past the environment',
  points: 'Destinations in the environment',
  lenses: 'Lenses',
  paths: 'Path',
  form: 'Form',
  forms: { cone: 'Cone', vortex: 'Vortex' },
  whole: 'Whole view',
  reset: 'Reset view',
  rotate: 'Rotate',
  detail: 'Detail',
  pause: 'Pause', play: 'Play',
  zoneHint: (name: string) => `Look at ${name}`,
  orientation: { kind: 'Orientation', title: 'Explore by zone, lens or point.', text: 'Choose a zone’s name to look at it; the others wait at the edges. Point to or focus a destination to see what it is, and follow its link to go there. Drag the spiral, or use the arrow keys on it, to turn it.' },
  pointKind: 'Destination', caseKind: 'Case study', zoneKind: 'Zone',
  proposed: (zone: string) => `Proposed zone: ${zone}.`,
  inPath: (path: string, order: number, count: number) => `Case ${order} of ${count} in “${path}”.`,
  memberOf: (section: string) => `Part of ${section}.`,
  status: 'Same destinations in every view and lens; the form keeps changing.',
  reduced: 'Motion is off, as this device asks. Zones, lenses and turning still change the view, in one step.',
  slow: 'Motion paused: this device draws the spiral slowly. Press Play to try again.',
  actions: { work: 'See the case studies', contact: 'Contact me' },
  reading: {
    title: 'The environment in ==words==',
    intro: 'Everything the figure marks, in reading order: the three zones from the bed up, with the destinations proposed for each, then the two reading paths and the one relationship the site states.',
    pathsTitle: 'Reading ==paths==',
    pathsIntro: 'The two curated paths through the case studies, in their order. In the figure they rise together as a double helix.',
    relationsTitle: 'Stated relationship',
  },
  built: {
    title: 'How it is ==built==',
    items: [
      ['F1 · Construction', 'One closed curve swept up the axis is the whole form. It turns as it rises; its radius gathers the bed’s material to a waist and opens above; it deforms most where the material is densest. Three smaller swept families lie in the bed as bodies of material.'],
      ['F2 · Navigation', 'The destinations are ringed points fixed in the environment: the spiral turns past them, and their labels follow them through every change of view. In the Paths lens the two reading paths rise as a double helix, each case ringed in its path’s order.'],
      ['F3 · Organization', 'The three zones organize the environment: what exists is the bed, how we understand it the graduated structures, what else is possible the opening crown. Each zone’s name is a control: choose it to look at that zone.'],
      ['Material', 'Silver for structure; luminous cores for what is marked and what rises; twelve spectral hues, varied in lightness and strength, for the filaments; steel for the graduations; one ember line for the turn.'],
      ['Movement', 'Every part keeps its own rate: the bed turns faster toward the root, grains rise and change material as they go, the crown sheds light and the axis sways. Weather changes the sway, the density and the hue.'],
      ['On a phone', 'The stage is portrait and the spiral is scaled to its width, so the bed and the crown run past the edges instead of the figure shrinking. The zone names line the left edge and are the way in: choosing one brings that zone close and labels its destinations, while the other names wait at the top or bottom edge. Every destination is also listed after the figure.'],
    ] as const,
  },
  open: {
    title: 'Still ==open==',
    items: [
      'Which zone each destination belongs in. The grouping here is a proposal; changing it is one line, and the figure follows.',
      'Cone or vortex, or a profile between them.',
      'What sits under the new headline. The line and the lead under the current homepage headline were written for it and may no longer fit.',
      'Where the headline’s accent falls. “possible” is a proposal; the words are yours.',
      'Whether the reading paths also get their own representation in Selected work, beside the Paths lens here.',
      'The master directive PC-WD-04 has not reached this work yet. This specimen follows your seven decisions of 13 December and will be reconciled with the directive when it arrives.',
    ],
  },
} as const
