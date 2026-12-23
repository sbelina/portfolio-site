import { socialImagePath } from './social-images'
import { hiddenWork } from '../src/experiments/hidden-work/content'
import { conjunctionConjecture as essay } from '../src/content/essays/conjunction-conjecture'
import { foundationPages } from '../src/content/site-map'
import { spiralHeadline } from '../src/content/living-spiral'
import { plainText } from '../src/content/emphasis'
import { publicPath, publicBase } from '../src/public-path'
import { professionalFunctions, professionalIdentity, recruiterContact, tagline } from '../src/content/recruiter'
import { differentiator } from '../src/content/about'
import { practiceAreas } from '../src/content/capabilities'
/** Build-only metadata for the same public documents visitors can read. */
export const siteOrigin = 'https://producingcuriosity.com'
export const siteName = 'Producing Curiosity'
export const homeTitle = `Sami Belina — ${professionalIdentity}`
// The entrance and social card share the owner’s governing line.
const homeHeadlineText = plainText(spiralHeadline)
/** A concise description. Search engines may select another passage. */
export const homeDescription = 'Sami Belina traced a claims issue across three departments and identified eight shared challenges in 38 AI proposals. Explore her research and experience.'
const imageAlt = `Producing Curiosity by Sami Belina, ${professionalIdentity}. ${homeHeadlineText} A luminous spiral opens out across graphite.`
// Share the same public strings between the PNG renderer and its text equivalent.
function card(slug: string, label: string, title: string, line: string) {
  return { path: `/social/${slug}.png`, label, title, line, alt: [siteName, label, title, line, 'Sami Belina'].join(' · ') }
}
export const editorialCards = {
  writing: card('field-notes', 'Notes', foundationPages.writing.title, foundationPages.writing.description),
  conjunction: card(essay.slug, 'Essay', essay.title, essay.subtitle),
  experiment: card('reveal-hidden-work', 'Illustrative experiment', hiddenWork.title, hiddenWork.question),
}

const personId = `${siteOrigin}/#sami-belina`
/**
 * Who the site is about, for search engines: name, the LinkedIn identity, the profile it
 * links to, and the areas of work. Only public, owner-supplied facts; no email address (spam)
 * and no employer, which stays unnamed in public copy.
 */
export const personSchema = {
  '@type': 'Person', '@id': personId, name: 'Sami Belina', url: `${siteOrigin}/`,
  description: professionalIdentity + '. ' + tagline, disambiguatingDescription: `${differentiator.lead} ${differentiator.turn}`, sameAs: [recruiterContact.linkedin],
  knowsAbout: [...professionalFunctions, ...practiceAreas.map(area => area.label), 'Human-centered research', 'Research strategy', 'Organizational effectiveness', 'Innovation strategy', 'Human systems research', 'Knowledge management', 'Survey and measurement design', 'Information architecture', 'Content governance'],
}
export const escapeAttribute = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

// Reject external, ambiguous or normalized URLs before HTML and XML can disagree.
function canonicalUrl(route: string) {
  const url = new URL(route, siteOrigin)
  if (url.origin !== siteOrigin || url.pathname !== route || !route.startsWith('/') || route.startsWith('//') || /[?#\\]/.test(route))
    throw new Error('Canonical route must be a local absolute path')
  return url.href
}

/** Review timestamps do not document substantive page changes. */
export function sitemapXml(paths: readonly string[]) {
  if (new Set(paths).size !== paths.length) throw new Error('Duplicate sitemap route')
  const urls = paths.map(route => `<url><loc>${escapeAttribute(canonicalUrl(route))}</loc></url>`)
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`
}

/** Structured data for one page: the person and site are referenced by @id, so every page joins one graph. */
export type JsonLd = Record<string, unknown>

export function seoHead({ title, description, route, indexable, website = false, jsonLd = [], image }: { title: string; description: string; route?: string; indexable: boolean; website?: boolean; jsonLd?: JsonLd[]; image?: { path: string; alt: string } }) {
  if (route) canonicalUrl(route)
  const imageUrl = siteOrigin + (image?.path ?? socialImagePath('/social-preview.png'))
  const canonical = route ? siteOrigin + publicPath(route) : undefined
  const meta = (name: string, value: string, property = false) => `<meta ${property ? 'property' : 'name'}="${name}" content="${escapeAttribute(value)}" />`
  const head = [
    `<title>${escapeAttribute(title)}</title>`, meta('description', description),
    meta('robots', indexable && publicBase() === '/' ? 'follow' : 'noindex, follow'),
    ...(canonical ? [`<link rel="canonical" href="${escapeAttribute(canonical)}" />`, meta('og:url', canonical, true)] : []),
    meta('og:type', jsonLd.some(node => node['@type'] === 'Article') ? 'article' : 'website', true), meta('og:site_name', siteName, true), meta('og:title', title, true), meta('og:description', description, true),
    meta('og:image', imageUrl, true), meta('og:image:type', 'image/png', true), meta('og:image:width', '1200', true), meta('og:image:height', '630', true), meta('og:image:alt', image?.alt ?? imageAlt, true),
    meta('twitter:card', 'summary_large_image'), meta('twitter:title', title), meta('twitter:description', description), meta('twitter:image', imageUrl), meta('twitter:image:alt', image?.alt ?? imageAlt),
  ]
  if (website && indexable && publicBase() === '/') {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebSite', '@id': `${siteOrigin}/#website`, name: siteName, url: `${siteOrigin}/`, description: homeDescription, inLanguage: 'en', author: { '@id': personId }, publisher: { '@id': personId } },
      personSchema,
    ] }).replaceAll('<', '\\u003c')
    head.push(`<script type="application/ld+json">${json}</script>`)
  } else if (indexable && publicBase() === '/' && jsonLd.length) {
    head.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLd }).replaceAll('<', '\\u003c')}</script>`)
  }
  return head.join('\n')
}

export const personRef = { '@id': personId }
export const websiteRef = { '@id': `${siteOrigin}/#website` }
/** Home › section › page, as search engines show it. */
export const breadcrumbs = (items: { name: string; path: string }[]): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: siteOrigin + publicPath(item.path) })),
})
