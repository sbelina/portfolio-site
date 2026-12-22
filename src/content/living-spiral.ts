import type { Observation } from '../construction/living-field'
import type { SpiralLens, SpiralStudies, SpiralStudyId, ZoneId } from '../construction/living-spiral'
import { domainNames, domainOrder } from './field-studies'

/**
 * Words for the living spiral specimen (/system/living-spiral/, noindex; 13 December 2026). The headline's words and
 * the three domain names are Sami Belina's, approved for public use on 13 December; everything else here is new copy,
 * flagged for review (docs/codex/DEC-13-LIVING-SPIRAL.md), including where the headline's accent falls and where each
 * destination is placed in the figure. Sami Belina's rulings of 14 December govern what the figure means: its height
 * expresses the development of understanding, not rank, chronology or membership, and a destination's place in it is
 * for finding it, kept apart from its stated relationships (docs/codex/DEC-14-EDITORIAL-DECISIONS.md).
 */

/** Sami Belina's governing headline (17 December 2026), verbatim; the accent on “possible” is a proposal. */
export const spiralHeadline = 'I investigate what exists to discover what else is ==possible==.'
export const zoneNames = domainNames
export const zoneOrder = domainOrder

/**
 * Where each destination is placed in the figure, so that it can be found there: a position for navigation, proposed
 * on 13 December and pending review. It classifies nothing. Sami Belina, 14 December 2026: “Do not permanently
 * classify entire website sections into individual zones.” Change a line here and the figure follows.
 */
export const spiralPlacements: Readonly<Record<string, ZoneId>> = {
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
  structure: { label: 'Examine form', detail: 'Form and material: what exists in the bed below, the structures of understanding through the middle, what else is possible opening above. Height shows understanding developing; it is not a rank, a timeline or a sorting of the site.' },
  relationships: { label: 'Trace connections', detail: 'Straight arrows are relationships the site states. The two reading paths rise as a double helix, one strand for each path, its cases ringed in reading order; choose a path to label them. The paths share no case: where the strands cross is drawn, not stated. Everything else curved is art.' },
  conditions: { label: 'Explore conditions', detail: 'Density, drift and color answer to the weather; they predict nothing. A fixture changes one condition at a time.' },
  time: { label: 'Examine development', detail: 'Trails show where each strand was 1.4 seconds ago by its own clock, so different rates leave different gaps. Illustrative time, not a record of anything.' },
  knowledge: { label: 'Inspect understanding', detail: 'What each mark is. Solid ember arrows: relationships the site states. Dashed steel leaders: where each destination is placed so it can be found, a position for navigation pending review, not a classification. Everything curved: art. Point to a destination to see the sources, construction and interpretation of each part of it.' },
  possibilities: { label: 'Explore possibilities', detail: 'A bounded experiment in form: change how far the body opens above the waist and compare it with the baseline form, outlined in steel. Only the drawing changes; destinations, links and paths stay as they are.' },
}

/** Home follows the inquiry thread through the same zones used in the full construction study. */
export const inquiryLensDetails: Readonly<Record<SpiralLens, string>> = {
  structure: 'Follow the warm thread from what exists, through how we understand it, toward what else is possible. The cooler thread brings the question back.',
  relationships: 'Each curved path traces a reading order. Choose a path to bring its cases forward. Straight arrows show stated relationships. Crossings carry no such meaning.',
  conditions: 'Wind bends the spiral, temperature shifts its colors and humidity changes its optical density. Try one condition at a time to see the effect.',
  time: 'Silver trails mark where selected threads were 1.4 seconds earlier. Different rates leave different gaps. The elapsed time belongs to the drawing.',
  knowledge: 'Solid arrows show stated relationships. Dashed lines show where destinations sit for navigation. Focus a name on the map to inspect its source.',
  possibilities: 'Change the opening or turn the cone into a vortex. Steel lines retain the original opening for comparison. The same destinations and reading paths remain available.',
}

/**
 * The construction studies (PC-WD-04 §12, S01–S05), as the page names them: namespaced “Spiral · S01” so they are not
 * mistaken for the “Construction · S01” specimens on /system/ (Sami Belina, 14 December 2026). Each choice says what it
 * changes; the baseline is the specimen as first built (S1). New copy, flagged for review.
 */
export const spiralStudyCopy: { readonly [K in SpiralStudyId]: { code: string; label: string; choices: Readonly<Record<SpiralStudies[K], { label: string; detail: string }>> } } = {
  viewpoint: { code: 'Spiral · S01', label: 'Viewpoint', choices: {
    oblique: { label: 'Oblique', detail: 'From a little above: the lift from bed to crown and the depth of the body both show. The tilt follows the zone being looked at.' },
    axial: { label: 'From above', detail: 'Looking down the axis, a real change of projection: the systems overlap as rings within rings, the crown nearest. The same points, labels and links.' },
    lateral: { label: 'Level', detail: 'Level with the axis: the three zones read as heights, bed to crown, and the body’s depth flattens.' },
  } },
  substrate: { code: 'Spiral · S02', label: 'Substrate', choices: {
    strata: { label: 'Strata', detail: 'The bed is sediment rings, three bodies of material and dust; the strands start from it.' },
    currents: { label: 'Currents', detail: 'Streamlines of the bed’s own field turn with it and are drawn up into the strands’ moving roots, a grain travelling each: the material is seen to feed the body.' },
  } },
  crest: { code: 'Spiral · S03', label: 'Crest', choices: {
    open: { label: 'Open', detail: 'The crown opens and frays outward; nothing comes back.' },
    returns: { label: 'Returns', detail: 'Six threads leave the crown, arc outside the body and settle into the bed, changing material as they fall: what becomes possible can become a condition again.' },
    tapered: { label: 'Returns, gathered', detail: 'As Returns, and the crown gathers inward at the very top, so the opening reads as a lip rather than a funnel.' },
  } },
  motion: { code: 'Spiral · S04', label: 'Motion', choices: {
    shared: { label: 'One spin', detail: 'The body turns on one shared spin; the bed, the grains and the crown keep their own rates.' },
    local: { label: 'Own rates', detail: 'Every strand keeps its own clock: a rate, a bounded wobble that never runs it backward, and a small ripple. The body moves as many motions, not as one rigid object.' },
  } },
  light: { code: 'Spiral · S05', label: 'Light', choices: {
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
  kicker: 'Spiral · S01–S08 construction specimens · 13 December 2026 · for review by Sami Belina, not the homepage',
  studiesLink: 'The three studies it is built from',
  questionsLink: 'Question field: placing work by its questions',
  label: 'FIG · Living spiral, construction specimens · an expressive model, not data · placed for navigation, not classified',
  still: 'A spiral of fine spectral and silver lines rising out of a dense bed of material, gathering to a waist, passing through graduated rings and opening at the top, with the site’s destinations marked as ringed points.',
  canvas: 'Living spiral: material rising from a dense bed through graduated rings and opening at the top, with the site’s destinations marked. Use the arrow keys to turn the view. The links on it, and the lists after it, go to the same places.',
  bypass: 'Skip past the environment',
  points: 'Destinations in the environment',
  lenses: 'Lenses',
  paths: 'Path',
  studies: {
    title: 'Construction: form, detail and studies',
    intro: 'Each study changes one thing against the specimen as first built (marked S1), on the same destinations, seed and camera. The spiral changes in place; nothing else does.',
    baseline: 'S1',
    restore: 'All S1',
    candidates: 'All candidates',
    now: (code: string, label: string, choice: string, detail: string) => `${code} · ${label}: ${choice}. ${detail}`,
  },
  experiment: {
    label: 'Opening above the waist',
    value: (percent: number) => `${percent}% of the baseline form`,
    restore: 'Restore baseline',
    none: 'No experiment: the spiral shows the baseline form.',
    shown: (percent: number) => `Experiment in form: the body opens to ${percent}% of the baseline form above the waist. The steel outline is the baseline form. Destinations, links and paths are unchanged.`,
  },
  sources: {
    title: 'Sources, construction and interpretation',
    destination: ['Link and name: from the site map.', 'Height: placed so it can be found, pending review; a position for navigation, not a classification.', 'Exact place on the spiral: drawn as art.'],
    case: ['Path and order: from the curated work paths.', 'Height: follows the path’s reading order; it ranks no case.', 'Exact place on the spiral: drawn as art.'],
    zone: ['Domain name: Sami Belina, 13 December 2026.', 'Height: the development of understanding, not a rank or a timeline.', 'Material and motion: drawn as art.'],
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
  placed: (zone: string) => `Placed at “${zone}” in the figure, so it can be found there; not a classification.`,
  placedList: (zone: string) => `Placed at “${zone}”, for finding`,
  inPath: (path: string, order: number, count: number) => `Case ${order} of ${count} in “${path}”.`,
  memberOf: (section: string) => `Part of ${section}.`,
  status: 'Same destinations in every view and lens; the form keeps changing.',
  reduced: 'Motion is off, as this device asks. Zones, lenses and turning still change the view, in one step.',
  slow: 'Motion paused: this device draws the spiral slowly. Press Play to try again.',
  actions: { work: 'See the case studies', contact: 'Contact me' },
  reading: {
    title: 'The environment in ==words==',
    intro: 'Start with the three domains, then explore the destinations, the two reading paths and the stated relationship between destinations.',
    domainsTitle: 'The three ==domains==',
    altitude: 'Height in the figure expresses how understanding develops. It does not rank anything, mark completion or order events in time, and it does not sort the site’s sections: an investigation can take part in all three domains, and what becomes possible can become part of what exists, material for the next inquiry. Decided by Sami Belina, 14 December 2026.',
    destinationsTitle: '==Destinations==',
    destinationsIntro: 'Every destination the figure marks, in the site’s order. Each is placed at a height so that it can be found there; that place is for navigation and classifies nothing. The relationship the site states is listed separately below.',
    pathsTitle: 'Reading ==paths==',
    pathsIntro: 'The two curated paths through the case studies, in their order. In the figure they rise together as a double helix. Each strand holds one path’s cases, ringed in reading order as it rises; the height follows that order and ranks no case. The two paths share no case: where the strands cross or sit side by side is drawn, not stated.',
    relationsTitle: 'Stated relationship',
  },
  built: {
    title: 'How it is ==built==',
    items: [
      ['F1 · Construction', 'One closed curve swept up the axis is the whole form. It turns as it rises; its radius gathers the bed’s material to a waist and opens above; it deforms most where the material is densest. Three smaller swept families lie in the bed as bodies of material.'],
      ['F2 · Navigation', 'The destinations are ringed points fixed in the environment: the spiral turns past them, and their labels follow them through every change of view. In Trace connections the two reading paths rise as a double helix, each case ringed in its path’s order.'],
      ['F3 · Organization', 'The three domains organize the experience of inquiry: what exists is the bed, how we understand it the graduated structures, what else is possible the opening crown. Height expresses that development, not a rank, and sorts none of the site’s sections; destinations sit along it only so they can be found. Each domain’s name is a control: choose it to look at that part of the spiral.'],
      ['Material', 'Silver for structure; luminous cores for what is marked and what rises; twelve spectral hues, varied in lightness and strength, for the filaments; steel for the graduations; one ember line for the turn.'],
      ['Movement', 'Every part keeps its own rate: each strand runs on its own clock, the bed turns faster toward the root, grains rise and change material as they go, the crown sheds light and the axis sways. Weather changes the sway, the density and the hue. A pause or a hidden tab stops the clocks; nothing jumps ahead on return.'],
      ['Lenses', 'Six lenses change what the same environment shows: form, stated connections and paths, conditions, development over time, the sources, construction and interpretation of each mark, and one bounded experiment in form compared against the baseline form. None of them changes a destination, a link or a path.'],
      ['On a phone', 'The stage is portrait and the spiral is scaled to its width, so the bed and the crown run past the edges instead of the figure shrinking. The zone names line the left edge and are the way in: choosing one brings that zone close and labels the destinations placed there, while the other names wait at the top or bottom edge. Every destination is also listed after the figure.'],
    ] as const,
  },
  history: {
    title: 'Decision ==history==',
    items: [
      '13 December 2026 · Sami Belina: the three field studies are complementary parts of one living environment, not alternatives, brought together here as a spiral rising from the material of what exists, through the structures of how we understand it, into what else is possible. The three domain names are approved for public use, and the headline’s words are set.',
      '14 December 2026 · Sami Belina: the spiral’s height expresses the development of understanding, not rank, importance, completion, chronology or membership. No section of the site is classified into a single domain; a destination’s place in the figure is for finding it, kept apart from the relationships the site states. This settles the earlier question of which zone each destination belongs in.',
      '14 December 2026 · Sami Belina: changing how far the body opens is an experiment in form, compared with the baseline form; the reading paths keep their double helix, with how it follows reading order explained; the construction studies are numbered Spiral · S01–S08, apart from the Construction · S01–S05 specimens on the design-system page.',
    ],
  },
  open: {
    title: 'Still ==open==',
    items: [
      'Where each destination is placed in the figure. The place is for finding it, not a classification; changing it is one line, and the figure follows.',
      'Cone or vortex, or a profile between them.',
      'What sits under the new headline. The line and the lead under the current homepage headline were written for it and may no longer fit.',
      'Where the headline’s accent falls. “possible” is a proposal; the words are Sami Belina’s.',
      'Whether the reading paths also get their own representation in Selected work, beside Trace connections here.',
      'Which study candidates to keep: each can be kept, changed or rejected on its own (Spiral · S01–S05 in the console above, shown when JavaScript runs; Spiral · S06 the Inspect understanding and Explore possibilities lenses; Spiral · S07 the labels and zone navigation; Spiral · S08 the fixtures).',
      'How Read site and Explore relate on the homepage: a proposal comes with the landing, not with these specimens.',
    ],
  },
} as const

/**
 * Specimen A (PC-WD-04 Creative and Experiential Amendment §10 and §20, proposed 15 December 2026, for owner review):
 * the band compared as a whole. Every option keeps the same words, links and figure; only how they are set changes.
 * Specimen copy by Claude, for Sami Belina's review. The introductions are exact statements already published, admitted
 * through I44; the amendment's own candidate wording is private and is not used here.
 */
export const compositionCopy = {
  summary: 'Specimen A · compose the band',
  intro: 'Each choice below changes one property. The H1, the links and the figure stay the same in every option. The introductions are statements already published, one on Practice and one on About, admitted as proposals; none is approved for the homepage.',
  presetsLegend: 'Compositions',
  more: 'Change one property at a time',
  presets: { built: 'As built', proposed: 'Proposed, introduction in ink', proposedOrigin: 'Proposed, introduction in orange' },
  legends: { intro: 'Introduction', headline: 'The H1', material: 'Material', labels: 'Labels' },
  intros: { none: 'None', philosophy: 'Research philosophy, in ink', 'philosophy-origin': 'Research philosophy, in orange', principle: 'Guiding principle, in ink', 'principle-origin': 'Guiding principle, in orange' },
  headlines: { published: 'As published', unaccented: 'Unaccented', equal: 'Two phrases, equal weight', 'origin-span': 'One phrase in orange' },
  materials: { instrument: 'Instrument (as built)', optical: 'Optical' },
  labels: { built: 'Orange, as built', neutral: 'Neutral grey' },
  properties: { intro: 'the introduction', headline: 'the H1', material: 'the material', labels: 'the labels' },
  unchanged: 'As built: nothing is changed.',
  changed: (items: readonly string[]) => items.length === 1 ? `Changed from as built: ${items[0]}. Only this property differs, so any difference you see comes from it.` : `Changed from as built: ${items.join(', ')}. ${items.length} properties changed together, so the effect of any one of them cannot be read from this composition alone.`,
  notes: {
    material: 'Optical: the same twelve hues taken further apart, deeper darks, saturated midtones and near-white highlights, with the strands’ light added together on a deeper, pigmented ground (a registered ramp anchor, not a new colour). Hue still follows each strand, never a value, rank or confidence.',
    equal: 'The two phrases carry equal weight. The connecting words are lighter. The spiral retains all three domains.',
    neutral: 'Neutral labels: the identity line in grey instead of orange, so it does not compete with an introduction.',
  },
  noScript: 'With JavaScript, these controls change the band in place. Without it, the band is shown as built.',
} as const
