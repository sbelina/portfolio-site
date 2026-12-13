import type { Observation } from '../construction/living-field'
import type { SpiralLens, SpiralStudies, SpiralStudyId, ZoneId } from '../construction/living-spiral'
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

/** The six lenses, with the directive's operation names (PC-WD-04 §7.1) as their labels. */
export const spiralLensCopy: Readonly<Record<SpiralLens, { label: string; detail: string }>> = {
  structure: { label: 'Examine form', detail: 'Form and material: what exists in the bed below, the structures of understanding through the middle, what else is possible opening above.' },
  relationships: { label: 'Trace connections', detail: 'Straight arrows are relationships the site states. The two reading paths rise in order as a double helix, each case ringed; choose a path to label its cases. Everything else curved is art.' },
  conditions: { label: 'Explore conditions', detail: 'Density, drift and color answer to the weather; they predict nothing. A fixture changes one condition at a time.' },
  time: { label: 'Examine development', detail: 'Trails show where each strand was 1.4 seconds ago by its own clock, so different rates leave different gaps. Illustrative time, not a record of anything.' },
  knowledge: { label: 'Inspect understanding', detail: 'What each mark is. Solid ember arrows: relationships the site states. Dashed steel leaders: the zone each destination is proposed for, pending review. Everything curved: art. Point to a destination to see the evidence for each part of it.' },
  possibilities: { label: 'Explore possibilities', detail: 'A bounded hypothesis: change how far the body opens above the waist and compare it with the published form, outlined in steel. Only the drawing changes; destinations, links and paths stay as they are.' },
}

/**
 * The construction studies (PC-WD-04 §12, S01–S05), as the page names them. Each choice says what it changes; the
 * baseline is the specimen as first built (S1). New copy, flagged for owner review.
 */
export const spiralStudyCopy: { readonly [K in SpiralStudyId]: { code: string; label: string; choices: Readonly<Record<SpiralStudies[K], { label: string; detail: string }>> } } = {
  viewpoint: { code: 'S01', label: 'Viewpoint', choices: {
    oblique: { label: 'Oblique', detail: 'From a little above: the lift from bed to crown and the depth of the body both show. The tilt follows the zone being looked at.' },
    axial: { label: 'From above', detail: 'Looking down the axis, a real change of projection: the systems overlap as rings within rings, the crown nearest. The same points, labels and links.' },
    lateral: { label: 'Level', detail: 'Level with the axis: the three zones read as heights, bed to crown, and the body’s depth flattens.' },
  } },
  substrate: { code: 'S02', label: 'Substrate', choices: {
    strata: { label: 'Strata', detail: 'The bed is sediment rings, three bodies of material and dust; the strands start from it.' },
    currents: { label: 'Currents', detail: 'Streamlines of the bed’s own field turn with it and are drawn up into the strands’ moving roots, a grain travelling each: the material is seen to feed the body.' },
  } },
  crest: { code: 'S03', label: 'Crest', choices: {
    open: { label: 'Open', detail: 'The crown opens and frays outward; nothing comes back.' },
    returns: { label: 'Returns', detail: 'Six threads leave the crown, arc outside the body and settle into the bed, changing material as they fall: what becomes possible can become a condition again.' },
    tapered: { label: 'Returns, gathered', detail: 'As Returns, and the crown gathers inward at the very top, so the opening reads as a lip rather than a funnel.' },
  } },
  motion: { code: 'S04', label: 'Motion', choices: {
    shared: { label: 'One spin', detail: 'The body turns on one shared spin; the bed, the grains and the crown keep their own rates.' },
    local: { label: 'Own rates', detail: 'Every strand keeps its own clock: a rate, a bounded wobble that never runs it backward, and a small ripple. The body moves as many motions, not as one rigid object.' },
  } },
  light: { code: 'S05', label: 'Light', choices: {
    delicate: { label: 'Delicate', detail: 'Fine lines of even weight.' },
    bold: { label: 'Bold range', detail: 'More range between the boldest and finest marks: bold strands widen and brighten, fine ones quiet, and a faint core lights the waist. Not more glow.' },
  } },
}

/** Synthetic weather (S08): one bound variable at a time against the default. A null value keeps the default. */
export const spiralFixtures = {
  neutral: { label: 'Default', observation: null, detail: 'the spiral’s own conditions, no weather applied' },
  cold: { label: 'Cold', observation: { temperatureC: -22, humidityPercent: null, windKmh: null }, detail: '−22 °C; humidity and wind at the default' },
  warm: { label: 'Warm', observation: { temperatureC: 28, humidityPercent: null, windKmh: null }, detail: '28 °C; humidity and wind at the default' },
  humid: { label: 'Humid', observation: { temperatureC: null, humidityPercent: 95, windKmh: null }, detail: '95% humidity; temperature and wind at the default' },
  dry: { label: 'Dry', observation: { temperatureC: null, humidityPercent: 15, windKmh: null }, detail: '15% humidity; temperature and wind at the default' },
  windy: { label: 'Windy', observation: { temperatureC: null, humidityPercent: null, windKmh: 40 }, detail: '40 km/h wind; temperature and humidity at the default' },
} as const satisfies Record<string, { label: string; observation: Observation | null; detail: string }>
export type SpiralFixture = keyof typeof spiralFixtures

export const spiralCopy = {
  kicker: 'Construction specimens S01–S08 · 13 December 2026 · for owner review, not the homepage',
  studiesLink: 'The three studies it is built from',
  label: 'FIG · Living spiral, construction specimens · an expressive model, not data · zones proposed for review',
  still: 'A spiral of fine spectral and silver lines rising out of a dense bed of material, gathering to a waist, passing through graduated rings and opening at the top, with the site’s destinations marked as ringed points.',
  canvas: 'Living spiral: material rising from a dense bed through graduated rings and opening at the top, with the site’s destinations marked. Use the arrow keys to turn the view. The links on it, and the lists after it, go to the same places.',
  bypass: 'Skip past the environment',
  points: 'Destinations in the environment',
  lenses: 'Lenses',
  paths: 'Path',
  studies: {
    title: 'Construction studies',
    intro: 'Each study changes one thing against the specimen as first built (marked S1), on the same destinations, seed and camera. The spiral changes in place; nothing else does.',
    baseline: 'S1',
    restore: 'All S1',
    candidates: 'All candidates',
    now: (code: string, label: string, choice: string, detail: string) => `${code} ${label}: ${choice}. ${detail}`,
  },
  hypothesis: {
    label: 'Opening above the waist',
    value: (percent: number) => `${percent}% of the published form`,
    restore: 'Restore baseline',
    none: 'No hypothesis: the spiral shows the published form.',
    shown: (percent: number) => `Hypothesis: the body opens to ${percent}% of the published form above the waist. The steel outline is the published form. Destinations, links and paths are unchanged.`,
  },
  evidence: {
    title: 'What this is made of',
    destination: ['Link and name: stated, from the site map.', 'Zone: proposed, pending your review.', 'Place on the spiral: art.'],
    case: ['Path and order: stated, from the work paths.', 'Place on the spiral: art.'],
    zone: ['Name: yours, approved 13 December.', 'Its height and material: art.'],
  },
  fixtures: {
    title: 'Fixtures',
    status: (label: string, detail: string) => `Synthetic fixture · ${label}: ${detail} · not an observation`,
  },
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
      ['F2 · Navigation', 'The destinations are ringed points fixed in the environment: the spiral turns past them, and their labels follow them through every change of view. In Trace connections the two reading paths rise as a double helix, each case ringed in its path’s order.'],
      ['F3 · Organization', 'The three zones organize the environment: what exists is the bed, how we understand it the graduated structures, what else is possible the opening crown. Each zone’s name is a control: choose it to look at that zone.'],
      ['Material', 'Silver for structure; luminous cores for what is marked and what rises; twelve spectral hues, varied in lightness and strength, for the filaments; steel for the graduations; one ember line for the turn.'],
      ['Movement', 'Every part keeps its own rate: each strand runs on its own clock, the bed turns faster toward the root, grains rise and change material as they go, the crown sheds light and the axis sways. Weather changes the sway, the density and the hue. A pause or a hidden tab stops the clocks; nothing jumps ahead on return.'],
      ['Lenses', 'Six lenses change what the same environment shows: form, stated connections and paths, conditions, development over time, what each mark is made of, and one bounded hypothesis compared against the published form. None of them changes a destination, a link or a path.'],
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
      'Whether the reading paths also get their own representation in Selected work, beside Trace connections here.',
      'Which study candidates to keep: each can be kept, changed or rejected on its own (S01–S05 above; S06 the Knowledge and Possibilities lenses; S07 the labels and zone navigation; S08 the fixtures).',
      'How Read site and Explore relate on the homepage: a proposal comes with the landing, not with these specimens.',
    ],
  },
} as const
