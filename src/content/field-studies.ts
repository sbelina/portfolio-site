import { publishedPaths, workPaths } from './capabilities'
import { caseNames } from './primary-evidence'
import type { DomainId, StudyPath } from '../construction/field-studies'

/**
 * Words for the field studies page (/system/field-studies/, noindex; 13 December 2026). All of it is new copy and is
 * flagged for review (docs/codex/DEC-13-FIELD-STUDIES.md); none of it is on a public page that search engines list.
 * The three domain names are Sami Belina's own, from the second reference image; About's guiding principle is quoted
 * once. Sami Belina's ruling of 14 December on F3 governs how its elements are described
 * (docs/codex/DEC-14-EDITORIAL-DECISIONS.md).
 */

/** F3's domain names: Sami Belina's own words, from the second reference image (13 December 2026), in its order. */
export const domainNames: Readonly<Record<DomainId, string>> = { exists: 'What exists', understand: 'How we understand it', possible: 'What else is possible' }
export const domainOrder: readonly DomainId[] = ['exists', 'understand', 'possible']

/** F2's paths: Sami Belina's curated paths over the published cases, in path order, with the cases' approved names. */
export function studyPaths(entries: readonly { slug?: string; path: string }[]): StudyPath[] {
  const bySlug = new Map(entries.filter(entry => entry.slug).map(entry => [entry.slug!, entry.path]))
  return publishedPaths([...bySlug.keys()]).map(path => ({
    id: path.id, label: path.label,
    cases: path.slugs.map(slug => ({ slug, name: caseNames[slug] ?? slug, href: bySlug.get(slug)! })),
  }))
}
/** The path ids F2 can show, in the curated order (for the option buttons when a path has no published case). */
export const studyPathIds = workPaths.map(path => path.id)

export type StudyCopy = {
  code: string; title: string; label: string
  principle: string; keeps: string; changes: string; states: string; elements?: string; placement: string
  still: string; canvas: string; list: string; text: string
  options: readonly (readonly [string, string])[]; optionsLabel: string
}

export const studiesCopy = {
  kicker: 'Construction studies F1–F3 · 13 December 2026 · proposals for review by Sami Belina',
  title: 'Field ==studies==',
  lead: 'Three construction studies for the homepage’s living environment, each built as a working specimen from principles in two reference images. Turn them, change what they show and follow their links. None of them is on the homepage.',
  spiral: {
    text: 'Sami Belina decided on 13 December that the three studies are not alternatives but complementary parts of one environment: F1 its construction, F2 its navigation and F3 its organization. The living spiral brings them together.',
    link: 'See the living spiral',
  },
  boundary: 'These are design studies, not case evidence. The forms and their motion are art. Only the links, names and stated orders come from the site’s records, and each figure says which is which.',
  contents: 'Studies on this page',
  baseline: {
    title: 'The ==baseline==',
    text: 'The living field in review stays as it is: three overlapping systems of moving filaments with the site’s destinations marked, five lenses, the weather, the frame budget and the still. Every study keeps those safeguards: it moves only when motion is allowed and it is on screen, it can be paused, it steps down on a slow device, and its links work without JavaScript.',
    link: 'See the living field on the homepage',
  },
  pause: 'Pause', play: 'Play', reset: 'Reset view', show: 'Show',
  reduced: 'Your device asks for reduced motion, so this figure holds still. Its controls still change what it shows.',
  slow: 'Motion paused: this device could not draw the figure smoothly. Play resumes it.',
  compare: {
    title: 'Side by ==side==',
    caption: 'How the three studies and the baseline differ: what each figure is about, what it states and what it gives the living spiral.',
    head: ['', 'Baseline', 'F1 · Swept families', 'F2 · Paths', 'F3 · Domains'],
    rows: [
      ['About', 'The site’s sections', 'The site’s sections', 'The work: the cases in their curated order', 'Relationships among the three domains of inquiry'],
      ['States', 'Destinations and one membership', 'The same, nothing new', 'Each path’s cases and their order', 'Three domain names, by Sami Belina'],
      ['Art', 'Systems, filaments, weather', 'The swept forms and grey points', 'The forms and where each path runs', 'The fibers and the path’s exact course; the overlap and the path’s passage through all three are diagrammatic'],
      ['In the spiral', 'Its safeguards: lifecycle, lenses, weather and the frame budget', 'Construction: one swept form, and families in the bed', 'Navigation: registered points, and the paths as a lens', 'Organization: the three domains as heights of one development, from the bed up'],
    ],
  },
  history: {
    title: 'Decision ==history==',
    items: [
      '13 December 2026 · Sami Belina: the three studies are complementary parts of one living environment, not alternatives, and the three domain names are approved for public use.',
      '13 December 2026 · Sami Belina: keep the spectral richness, optical delicacy and dynamic range of the references, not silver or uniformly pastel color. The studies here keep their low-chroma hues; the spiral develops twelve spectral hues of varied lightness and strength. All of them are marks, not text; their contrast against the ground is checked as art.',
      '14 December 2026 · Sami Belina: F3 is a conceptual construction study of relationships among the three domains of inquiry. Its overlap expresses that the domains coexist and can be crossed; its path shows that an inquiry can traverse them, not a sequence every inquiry must follow. Each element is described by what it communicates.',
    ],
  },
  open: {
    title: 'Still ==open==',
    items: [
      'F2’s paths are a lens of the living spiral. Whether they also get their own representation in Selected work is still open.',
      'The reference images stay private. This page records the principles taken from them, not the pictures.',
    ],
  },
  studies: {
    families: {
      code: 'F1', title: 'Swept ==families==', label: 'FIG · F1 Swept families · the same destinations, another construction',
      principle: 'From the first reference: one closed curve, repeated in nested copies that turn and taper, reads as a surface with depth. Where the copies turn edge-on they crowd into moiré.',
      keeps: 'The destinations, their links and the one stated relationship: the Atlas of Inquiry is one of the Experiments pages.',
      changes: 'Each system becomes a swept surface instead of a cloud of filaments. Destinations are ringed points on the surfaces; grey points mark places of interest with no link.',
      states: 'Nothing new. Which surface a destination sits on is art.',
      placement: 'The spiral’s construction: one swept curve is its whole form, and three families lie in its bed.',
      still: 'Three twisting surfaces of fine nested curves in pale cyan, green, amber and violet on a dark ground, with the site’s destinations marked as ringed points.',
      canvas: 'Swept families: three surfaces of nested curves turning slowly, with the site’s destinations marked. Use the arrow keys to turn the view. The links beside it go to the same places.',
      list: 'Destinations in the figure',
      text: 'Three surfaces, each one curve repeated as it turns and narrows. The site’s destinations are ringed points on them. With Relationships chosen, an arrow runs from Experiments to the Atlas of Inquiry.',
      optionsLabel: 'Show',
      options: [['structure', 'Structure'], ['relationships', 'Relationships']],
    },
    paths: {
      code: 'F2', title: 'Paths through the ==field==', label: 'FIG · F2 Paths · stated order on art trajectories',
      principle: 'From the first reference: thick ember trajectories cross the fine forms. The points that matter sit on a trajectory and are ringed; the others stay grey.',
      keeps: 'The swept forms as ground; the cases’ approved names and addresses; the two curated paths and their order, as the Work collection lists them.',
      changes: 'The figure carries the work, not only the site’s sections. Each case is a ringed point on its path, numbered in the path’s order, with an arrow at the end.',
      states: 'Which cases each path holds, and in what order. Where a path runs is art. The two paths cross in the picture; they share no case.',
      placement: 'The spiral’s navigation: the destinations are its registered points, and the two paths its Paths lens. The paths may also get their own place in Selected work.',
      still: 'Two thick orange trajectories crossing fine twisting surfaces on a dark ground: a long S-curve and a long diagonal, each with the cases marked as ringed points in order and an arrow at its end.',
      canvas: 'Paths: two curated reading paths through the cases, drawn as trajectories across the swept surfaces. Use the arrow keys to turn the view. The links beside it go to the same cases.',
      list: 'Cases in the figure, by path',
      text: 'Two trajectories cross the surfaces, one for each curated path. Each case is a numbered, ringed point on its path, in the path’s order. The paths cross in the picture but share no case.',
      optionsLabel: 'Show',
      options: [['all', 'Both paths']],
    },
    domains: {
      code: 'F3', title: 'Three ==domains==', label: 'FIG · F3 Domains · conceptual construction study · names stated, overlap and path diagrammatic, fibers art',
      principle: 'From the second reference: three overlapping domains, each with its own faint texture; one ember path that passes through all three and turns back once; a ringed point where all three overlap.',
      keeps: 'The three domain names, by Sami Belina, from the reference. An interpretation, offered for review: they echo the guiding principle on About, “I investigate what else is possible through understanding what already exists.”',
      changes: 'A diagram instead of a field: flat, labelled and slower. It studies how the three domains relate, not the site’s sections.',
      states: 'The three names. Nothing else is stated: the path describes no case and no investigation.',
      elements: 'The overlap is diagrammatic: the domains coexist, and an inquiry can cross from one to another. The ringed point marks where all three overlap; it is not a destination. The path shows that one inquiry can traverse all three domains, not a sequence every inquiry must follow; its turns and its loop carry no stated meaning. The fibers are art.',
      placement: 'The spiral develops this model spatially and developmentally: what exists is its bed, how we understand it its structures, what else is possible its opening crown.',
      still: 'Three overlapping circles on a dark ground, in muted slate, khaki and sage, each holding faint fibers. One orange path passes through all three, loops once, and leaves; a small orange ring marks where all three overlap.',
      canvas: 'Three domains: what exists, how we understand it and what else is possible, with one inquiry path through all three.',
      list: 'Domains in the figure',
      text: 'Three overlapping domains: What exists; How we understand it; What else is possible. One path enters through what exists, crosses into how we understand it, turns back once there, and leaves through what else is possible. A ringed point marks where all three overlap. It marks the overlap; it is not a destination.',
      optionsLabel: 'Show',
      options: [['all', 'All three'], ...domainOrder.map(id => [id, domainNames[id]] as const)],
    },
  } satisfies Record<'families' | 'paths' | 'domains', StudyCopy>,
  facets: { principle: 'From the reference', keeps: 'Keeps', changes: 'Changes', states: 'States', elements: 'Its elements', placement: 'In the spiral' },
}
