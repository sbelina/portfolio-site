import { inquirySpaceFormerPath, inquirySpacePath } from './inquiry-space/paths'
/** Static destinations own their URLs before any authored slug or alias. */
export const fieldComparison = '/system/compositions/living-field/'
export const publicStaticRoutes = ['/', '/investigations/', '/patterns/', '/practice/', '/writing/', '/system/', '/system/field-studies/', '/system/living-spiral/', '/system/compositions/encounter/', fieldComparison, '/system/question-field/', '/system/compositions/claims-operations/', '/system/compositions/integrated/claims-operations/', '/system/compositions/atlas-of-inquiry/', '/system/compositions/intentional-revelation/', '/experiments/reveal-hidden-work/', '/lab/', '/lab/atlas/', '/lab/atlas/text/', inquirySpacePath, '/lab/edge-case/'] as const
/** The integrated composition specimens (Creative and Experiential Amendment §20, proposed 15 December 2026): noindex, for owner review. */
export const compositionPaths = { claims: '/system/compositions/claims-operations/', atlas: '/system/compositions/atlas-of-inquiry/', integrated: '/system/compositions/integrated/claims-operations/' } as const
/** Former addresses that now redirect (worker/index.ts); reserved so no authored slug can take them. */
export const redirectedRoutes = [inquirySpaceFormerPath] as const
