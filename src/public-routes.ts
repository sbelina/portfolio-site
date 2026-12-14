import { inquirySpaceFormerPath, inquirySpacePath } from './inquiry-space/paths'
/** Static destinations own their URLs before any authored slug or alias. */
export const publicStaticRoutes = ['/', '/investigations/', '/patterns/', '/practice/', '/writing/', '/system/', '/system/field-studies/', '/system/living-spiral/', '/system/question-field/', '/experiments/reveal-hidden-work/', '/lab/', '/lab/atlas/', '/lab/atlas/text/', inquirySpacePath, '/lab/edge-case/'] as const
/** Former addresses that now redirect (worker/index.ts); reserved so no authored slug can take them. */
export const redirectedRoutes = [inquirySpaceFormerPath] as const
