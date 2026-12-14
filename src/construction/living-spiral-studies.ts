/**
 * The living spiral's lenses and construction studies, as names only. Kept apart from the recipe
 * (living-spiral.ts) so the specimen page can list them without loading the recipe before the renderer mounts.
 */

/**
 * The lenses (PC-WD-04 §7.1): the living field's five, and a sixth, generative one. Relationships also carries the
 * owner's reading paths (owner decision 5, 13 December): they are stated, directed orders. Knowledge shows what each
 * mark is (stated, proposed or art). Possibilities varies one parameter of the form against the published baseline.
 */
export const spiralLenses = ['structure', 'relationships', 'conditions', 'time', 'knowledge', 'possibilities'] as const
export type SpiralLens = (typeof spiralLenses)[number]

/**
 * The construction studies (PC-WD-04 §12, S01–S05): each varies one thing against the specimen as first built (S1,
 * `SPIRAL_BASELINE`), on the same subject, seed and camera. S06 is the Knowledge and Possibilities lenses, S07 the
 * labels and navigation, S08 the weather fixtures.
 */
export const SPIRAL_STUDIES = {
  viewpoint: ['oblique', 'axial', 'lateral'],
  substrate: ['strata', 'currents'],
  crest: ['open', 'returns', 'tapered'],
  motion: ['shared', 'local'],
  light: ['delicate', 'bold'],
} as const
export type SpiralStudyId = keyof typeof SPIRAL_STUDIES
export type SpiralStudies = { -readonly [K in SpiralStudyId]: (typeof SPIRAL_STUDIES)[K][number] }
export const spiralStudyIds = Object.keys(SPIRAL_STUDIES) as SpiralStudyId[]
export const SPIRAL_BASELINE: Readonly<SpiralStudies> = Object.freeze({ viewpoint: 'oblique', substrate: 'strata', crest: 'open', motion: 'shared', light: 'delicate' })
/** What the specimen opens with: the candidates the directive asks for (local rates, a substrate that feeds the body, a crown that can return, more range), pending the owner's choice. */
export const SPIRAL_DEFAULTS: Readonly<SpiralStudies> = Object.freeze({ viewpoint: 'oblique', substrate: 'currents', crest: 'returns', motion: 'local', light: 'bold' })

/** The bounds of the one hypothetical operation (S06): how far the body opens above the waist, against the published 1. */
export const OPENING_RANGE = [.6, 1.6] as const
