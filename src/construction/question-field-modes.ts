/**
 * The question field's four arrangements, apart from its recipe (question-field.ts) so the specimen page can name them
 * without loading the recipe, and the living spiral's with it, before the renderer mounts.
 */
export const fieldModes = ['reading', 'question', 'thread', 'visitor'] as const
export type FieldMode = (typeof fieldModes)[number]
