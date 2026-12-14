/**
 * The question field's choices, apart from its recipe (question-field.ts), so the specimen page can name them without
 * loading the recipe, and the living spiral's with it, before the renderer mounts.
 */
/** The four arrangements. */
export const fieldModes = ['reading', 'question', 'thread', 'visitor'] as const
export type FieldMode = (typeof fieldModes)[number]
/**
 * What a work's angle is studied by (ruling of 14 December: "Alphabetical meridians provide a construction baseline").
 * - alphabetical: each work's own meridian, in the order of its address (the baseline; states nothing).
 * - interrogative: works whose anchoring question opens with the same interrogative (where, what, why, whether…) sit
 *   side by side, read mechanically from the question's words.
 * - examines: works sit beside those Claude reads as examining the same kind of thing (an interpretation).
 * Nearness then shows a shared property of the anchors, never a relationship between the works.
 */
export const angleStudies = ['alphabetical', 'interrogative', 'examines'] as const
export type AngleStudy = (typeof angleStudies)[number]
/**
 * How a work's questions show their scope (ruling of 14 December: "Investigate size, containment, connectivity and
 * selective emphasis as alternative representations of scope"). Scope is contextual: each view is drawn from the
 * relationships between questions, never from a fixed size.
 */
export const scopeViews = ['size-connection', 'size', 'connection', 'containment', 'emphasis'] as const
export type ScopeView = (typeof scopeViews)[number]
/** Which works the field shows: the first four, as reviewed on 14 December, or all nine. */
export const fieldSets = ['nine', 'four'] as const
export type FieldSet = (typeof fieldSets)[number]
/** The id of a visitor's own question, held only in the page while it is open. */
export const LOCAL_PERSPECTIVE = 'yours'
