import { emitSocialImages } from './social-images'
import { professionalIdentity } from '../src/content/recruiter'
import BuildIndex from '../src/BuildIndex'
import { legacyFragments } from '../src/content/legacy-fragments'
import { FoundationPage, foundationPages, type FoundationData, type FoundationKind } from '../src/design/FoundationPage'
import { compositionPaths, fieldComparison, publicStaticRoutes } from '../src/public-routes'
import { revelationSlug } from '../src/content/revelation'
import { setPublicBase, publicPath, publicBase } from '../src/public-path'
import React from 'react'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { renderToString } from 'react-dom/server'
import App from '../src/App'
import { ReadingPage, type ReadingPageData } from '../src/reading/ReadingPage'
import { readingPageData } from '../src/reading/page-data'
import type { PublicProjection } from '../src/content/model'
import { migrationLedger } from './legacy-adapter'
import { verifyPublicAssets } from './public-assets'
import baselineAnchors from '../content/legacy-anchors.json' with { type: 'json' }
import { prerenderHiddenWork, hiddenWorkPath } from './build-experiment'
import { prerenderEdgeCase } from './build-play'
import { ProposalPage, proposalPages, type ProposalKind } from '../src/design/ProposalPage'
import { DeepDiveShell } from '../src/design/DeepDiveShell'
import { prerenderAtlas } from './build-atlas'
import { prerenderInquirySpace } from './build-inquiry-space'
import { inquirySpacePath } from '../src/inquiry-space/paths'
import { inquiryIllustrationProjection } from '../src/inquiry-space/illustration'
import { seoHead, sitemapXml, editorialCards, personSchema, homeTitle, homeDescription, siteOrigin, breadcrumbs, personRef, websiteRef, type JsonLd } from './seo'
import { caseSearch } from '../src/content/search-metadata'
import { workCollectionDescription } from '../src/content/site-map'
import { caseLabel, practiceExampleOf, selectedSlugs } from '../src/content/primary-evidence'
import { existsSync } from 'node:fs'
import { fieldModel, fieldPalette, fieldStillSvg, livingFieldSubject } from '../src/construction/living-field'
import { parseColour } from '../src/construction/materials'
import { fieldDestinations, statedMemberships } from '../src/content/landing-field'
import { livingFieldStillPath } from '../src/design/LivingField'
import { studyStillPath } from '../src/design/FieldStudies'
import { domainNames, studyPaths } from '../src/content/field-studies'
import { domainsSubject, familiesSubject, pathsSubject, studyModel, studyPalette, studyStillSvg } from '../src/construction/field-studies'
import { spiralModel, spiralPalette, spiralStillSvg, spiralSubject } from '../src/construction/living-spiral'
import { frameOrbit, heroTravel, orbitView } from '../src/construction/spiral-orbit'
import { spiralPlacements, zoneNames } from '../src/content/living-spiral'
import { inquiryStill, spiralStillPaths } from '../src/design/LivingSpiral'
import { questionStillPaths } from '../src/design/QuestionField'
import { questionFieldModel, questionFieldStillSvg, questionFieldSubject } from '../src/construction/question-field'
import { fieldInvestigations, perspectives } from '../src/content/question-field'
import { originDisplays, originRegistry } from '../src/content/origination'
import { caseNames } from '../src/content/primary-evidence'
import { rampAnchors } from './palette'
import { loadApprovedProjection } from './release'
import { llmsText } from './llms'
import { palette } from './palette'
import { conjunctionConjecture } from '../src/content/essays/conjunction-conjecture'
import { siteFontPreloads } from './fonts'
import { plainText } from '../src/content/emphasis'
import { escapeJson } from './json-island'

const fixture = process.argv.includes('--fixtures')
// Local owner-review preview of an UNAPPROVED candidate. Noindex, marked non-production, never deployed.
// npm run build:candidate -- --encounter compares the entrance using only the approved projection.
const encounter = process.argv.includes('--encounter')
if (encounter && (!process.argv.includes('--candidate') || process.env.PC_CANDIDATE_MODULE)) throw new Error('Encounter requires a separate candidate build with approved content')
const candidate = process.argv.includes('--candidate') && !encounter
if (fixture && (candidate || encounter)) throw new Error('Fixture and candidate previews are separate builds')
const preview = fixture || candidate || encounter
const outputArgument = process.argv.indexOf('--output')
const output = path.resolve(outputArgument >= 0 ? process.argv[outputArgument + 1] : fixture ? 'dist-fixtures' : candidate || encounter ? 'dist-candidate' : 'dist')
if ((candidate || encounter) && path.basename(output) === 'dist') throw new Error('Candidate previews never write to the production output directory')
setPublicBase(process.env.PUBLIC_BASE_PATH ?? '/')
// No canonical-content selection/approval exists. Static illustrative experiments
// have separate scoped owner authorization; never invent manuscript approval.
// Production reads only the owner-approved release, re-verified against exact record digests (scripts/release.ts).
// A candidate preview can instead load staged drafts kept outside this repository (evidence directive, 9 December):
// PC_CANDIDATE_MODULE names a local module exporting candidatePreviewProjection(). Candidate builds only, never dist.
const candidateModule = candidate ? process.env.PC_CANDIDATE_MODULE : undefined
const projection: PublicProjection = fixture ? (await import('../tests/fixtures/reading-content')).fixtureProjection() : candidate ? (candidateModule ? await (await import(pathToFileURL(path.resolve(candidateModule)).href)).candidatePreviewProjection() : (await import('../content/candidates/claims-operations')).claimsCandidatePreviewProjection()) : await loadApprovedProjection()
/** Preloading the two main faces lets text paint in its final font, so it does not reflow when the font arrives. */
const fontPreloads = (await siteFontPreloads(output)).map(href => `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin>`).join('')
// Cross-document Back can reach pagereveal before the external motion sheet
// is ready. Mirror only its motion-gated opt-in ahead of blocking assets.
// All styling and timing stay in motion.css. No script holds up navigation.
const earlyMotion = '<style>@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }</style>'
/** Every page's head: the browser toolbar takes the page's own ground (graphite on current pages, the retired dark on legacy fixtures), and the main faces preload. */
const withTheme = (html: string, current: boolean, ground = palette.dark.paper) => html
  .replace('<meta charset="UTF-8" />', match => match + earlyMotion)
  .replace(/<meta name="theme-color" content="[^"]*"/, `<meta name="theme-color" content="${current ? ground : palette.legacy.paper}"`).replace('</head>', `${fontPreloads}</head>`)
const [homeTemplate, readingTemplate, foundationTemplate] = await Promise.all([readFile(path.join(output, 'index.html'), 'utf8'), readFile(path.join(output, 'reading.html'), 'utf8'), readFile(path.join(output, 'foundation.html'), 'utf8')])
const legacyIds = new Set([...renderToString(<App />).matchAll(/\bid="([^"]+)"/g)].map(match => match[1]))
baselineAnchors.forEach(id => legacyIds.add(id))
const fragmentRedirects: Record<string, string> = {}
for (const alias of projection.aliases) if (alias.kind === 'fragment') {
  if (legacyIds.has(alias.fragment)) throw new Error('A legacy fragment needs an explicitly reviewed migration before replacement')
  fragmentRedirects[alias.fragment] = projection.entries.find(entry => entry.id === alias.targetId)!.path
}
const reading = { fixture, entries: projection.entries.filter(entry => entry.kind === 'investigation').map(({ id, path, slug, title, summary, investigation }) => ({ id, path, slug, title, summary, ...(investigation?.decision ? { stakes: investigation.decision.stakes } : {}), ...(investigation ? { visual: investigation.visual, composition: investigation.composition } : {}), ...(investigation?.deepDive ? { deepDive: true } : {}), ...(investigation?.brief ? { brief: investigation.brief } : {}), ...(investigation?.status ? { status: investigation.status } : {}), ...(investigation?.descriptor ? { descriptor: investigation.descriptor } : {}),
  ...(investigation?.figures?.some(figure => figure.headline) ? { headlines: investigation.figures.filter(figure => figure.headline).map(({ id, value, unit, label, basis, qualifier }) => ({ id, value, unit, label, basis, qualifier })) } : {}) })), fragmentRedirects }
// The question field (/system/question-field/, noindex): the investigations it shows, among the published cases only.
const questionFieldData = { caseCount: reading.entries.length, paths: studyPaths(reading.entries), cases: reading.entries.filter(entry => fieldInvestigations.some(item => item.slug === entry.slug)).map(entry => ({ slug: entry.slug!, href: entry.path, title: entry.title })) }
// C3 reads only the approved finding and situation. Missing records stay absent.
const projectInquiries = (slugs: readonly string[]) => slugs.flatMap(slug => {
  const entry = projection.entries.find(item => item.kind === 'investigation' && item.slug === slug)
  const discovery = entry?.investigation?.relationshipDiscovered?.match(/^==(.+?)==/)?.[1]
  const tension = entry?.investigation?.brief?.tension
  return entry && discovery && tension ? [{ slug, path: entry.path, discovery, tension }] : []
})
const inquiries = projectInquiries(selectedSlugs)
// Separate local hiring-order proof. The signed selection and the study remain unchanged.
const homeInquiries = process.env.PC_EMP_ORDER === 'hiring'
  ? projectInquiries(['enterprise-ai', 'claims-operations', 'accessibility-ai', 'brand-research'])
  : inquiries
// The origination study and the question field's introductions (PC-WD-04 Structural Revision v3 §3.3, I44): every
// selection admitted here, at the public projection, against the approved entries and their current revisions. The
// specimen pages are review surfaces: an unadopted selection shows as an attributed proposal there, and nowhere else.
const origins = originDisplays(originRegistry(projection.entries), 'review')
Object.assign(questionFieldData, { origins })
// Intentional revelation, R4 (DEC-16): the foreground and the evidence layer, from the approved Claims entry as released.
const revelationEntry = projection.entries.find(entry => entry.slug === revelationSlug)
const revelationData = revelationEntry?.investigation ? {
  summary: revelationEntry.summary,
  statements: revelationEntry.investigation.statements.map(({ id, kind, text, limitation }) => ({ id, kind, text, limitation })),
  implications: revelationEntry.investigation.decision?.implications.map(({ kind, text }) => ({ kind, text })) ?? [],
} : undefined
const questionHrefs = new Map(questionFieldData.cases.map(item => [item.slug, item.href]))
const questionFieldInput = {
  investigations: fieldInvestigations.filter(item => questionHrefs.has(item.slug)).map(item => ({ ...item, href: questionHrefs.get(item.slug)!, name: caseNames[item.slug] ?? item.slug })),
  visitors: perspectives.filter(item => !item.from || questionHrefs.has(item.from.slug)).map(item => ({ ...item, relevant: item.relevant.filter(link => questionHrefs.has(link.slug)) })).filter(item => item.relevant.length),
  paths: questionFieldData.paths.map(item => ({ id: item.id, label: item.label, cases: item.cases.map(entry => ({ slug: entry.slug })) })),
}
// Production home receives only approved, projected investigations; the client hydrates from the same home-reading JSON.
// Compare two entrances on this branch. Only the admitted, sourced lead is
// needed at Home. Never pass the full study registry or staged drafts into it.
const landing = (route: '/' | typeof fieldComparison) => {
  const spiral = route === '/' && !fixture && !candidate ? {
    caseCount: reading.entries.length, paths: questionFieldData.paths, encounter: true,
    origins: { 'hero:lead': origins['hero:lead'] }, inquiries: homeInquiries,
  } : undefined
  const homeMarkup = renderToString(fixture ? <App reading={reading} /> : <BuildIndex investigations={reading.entries} spiral={spiral} />)
  if (!homeTemplate.includes('<!--app-start-->') || !homeTemplate.includes('<!--app-end-->')) throw new Error('Home prerender markers missing')
  return withTheme(homeTemplate, !fixture).replace(/<!--app-start-->[\s\S]*?<!--app-end-->/, () => homeMarkup)
    .replace('data-edition="current"', fixture ? 'data-edition="legacy"' : 'data-edition="current"')
    .replace('name="color-scheme" content="light"', fixture ? 'name="color-scheme" content="dark"' : 'name="color-scheme" content="light"')
    .replace('<!--seo-head-->', () => seoHead({ title: homeTitle, description: homeDescription, route, indexable: indexableRoutes.includes(route), website: route === '/' }))
    .replace('<div id="root">', '<div id="root" data-prerendered="true">')
    .replace('</body>', `<script id="home-reading" type="application/json">${escapeJson({ ...reading, spiral })}</script></body>`)
}
// One selection feeds the document heads and sitemap. Public review routes
// are still rendered and inventoried even when excluded from search.
const indexableRoutes = preview || publicBase() !== '/' ? [] : [
  '/', hiddenWorkPath, ...Object.values(foundationPages).filter(page => page.indexable).map(page => page.path),
  ...(reading.entries.length ? ['/investigations/'] : []), ...projection.entries.map(entry => entry.path),
]
const home = landing('/')
if (!fixture && !candidate) {
  const target = path.join(output, fieldComparison.slice(1))
  await mkdir(target, { recursive: true })
  await writeFile(path.join(target, 'index.html'), landing(fieldComparison))
}
// Every old anchor stays reachable: as a target on the page, or as a fragment the homepage redirects
// to its current page.
for (const id of baselineAnchors) if (!home.includes(`id="${id}"`) && (fixture || !Object.hasOwn(legacyFragments, id))) throw new Error(`An existing legacy anchor would be lost: ${id}`)
await writeFile(path.join(output, 'index.html'), home)
await prerenderHiddenWork(output, fixture, indexableRoutes.includes(hiddenWorkPath))
await prerenderEdgeCase(output)
await prerenderAtlas(output)
const inquiryProjection = fixture ? projection : inquiryIllustrationProjection()
await prerenderInquirySpace(output, inquiryProjection, fixture)
const illustrativeEntries = fixture ? [] : inquiryProjection.entries
// Specimen B is built only from the approved release (never from fixtures or a candidate), so its address is listed only when it is built.
const claimsSpecimen = fixture || candidate ? undefined : projection.entries.find(entry => entry.slug === 'claims-operations')
const routes = [...publicStaticRoutes.filter(route => route === fieldComparison ? !fixture && !candidate : (route !== compositionPaths.claims && route !== compositionPaths.integrated) || claimsSpecimen), ...projection.entries.map(entry => entry.path), ...illustrativeEntries.map(entry => entry.path)]
if (new Set(routes).size !== routes.length || projection.aliases.some(alias => alias.kind === 'path' && routes.includes(alias.path))) throw new Error('An illustrative route collides with canonical content, an alias or a static destination')
async function page(file: string, data: ReadingPageData, title: string, description: string, route?: string, extra: { jsonLd?: JsonLd[]; image?: { path: string; alt: string } } = {}) {
  const html = withTheme(readingTemplate, !fixture || !!data.entry?.inquirySpace).replace('<!--reading-head-->', () => seoHead({ title, description, route, indexable: !!route && indexableRoutes.includes(route), ...extra }))
    .replace('<html lang="en">', !fixture || !!data.entry?.inquirySpace ? '<html lang="en" data-edition="current">' : '<html lang="en">')
    .replace('<!--reading-html-->', () => renderToString(<ReadingPage page={data} />))
    .replace('<!--reading-data-->', () => `<script id="reading-data" type="application/json">${escapeJson(data)}</script>`)
  const target = path.join(output, file)
  await mkdir(path.dirname(target), { recursive: true }); await writeFile(target, html)
}
await page('investigations/index.html', { ...readingPageData(projection, 'collection', fixture), ...(candidate ? { candidate: true } : {}) }, fixture ? 'Investigations — Producing Curiosity' : 'Case studies in human-centered research and evaluation · Sami Belina', workCollectionDescription(projection.entries.filter(entry => entry.kind === 'investigation').length), '/investigations/', { jsonLd: [
  { '@type': 'CollectionPage', '@id': `${siteOrigin}/investigations/#page`, name: 'Case studies', url: `${siteOrigin}/investigations/`, author: personRef, isPartOf: websiteRef,
    mainEntity: { '@type': 'ItemList', itemListElement: projection.entries.map((entry, index) => ({ '@type': 'ListItem', position: index + 1, url: siteOrigin + entry.path, name: plainText(entry.title) })) } },
  breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Case studies', path: '/investigations/' }]),
] })
for (const entry of projection.entries) {
  // Search gets a plain title naming the kind of work; the page keeps its editorial headline.
  const search = !fixture && !candidate && entry.slug ? caseSearch[entry.slug] : undefined
  const url = siteOrigin + entry.path
  const headline = plainText(entry.title)
  const image = entry.slug && existsSync(path.join('public', 'social', `${entry.slug}.png`)) ? { path: `/social/${entry.slug}.png`, alt: [caseLabel(entry.slug), headline, 'Sami Belina', professionalIdentity].filter(Boolean).join(' · ') } : undefined
  const jsonLd: JsonLd[] = search ? [
    { '@type': 'Article', '@id': `${url}#article`, headline, alternativeHeadline: search.title, description: search.description, url, mainEntityOfPage: url,
      author: personRef, publisher: personRef, isPartOf: websiteRef, inLanguage: 'en',
      ...(caseLabel(entry.slug) ? { about: caseLabel(entry.slug) } : {}), ...(image ? { image: siteOrigin + image.path } : {}) },
    breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Case studies', path: '/investigations/' }, { name: headline, path: entry.path }]),
  ] : []
  await page(`${entry.path.slice(1)}index.html`, { ...readingPageData(projection, 'entry', fixture, entry.id, fixture && entry.inquirySpace ? inquirySpacePath : undefined), ...(candidate ? { candidate: true } : {}) },
    search ? `${search.title} · Sami Belina` : `${headline}${candidate ? ' — unapproved candidate' : ''} — Producing Curiosity`, search?.description ?? plainText(entry.summary), entry.path, { jsonLd, image })
}
// Specimen B (PC-WD-04 Creative and Experiential Amendment §20, proposed 15 December 2026): the approved Claims case,
// composed for owner review on a noindex address. The case's own page is unchanged.
{
  if (claimsSpecimen) await page(`${compositionPaths.claims.slice(1)}index.html`, { ...readingPageData(projection, 'entry', false, claimsSpecimen.id), composition: 'c3' },
    'Claims operations · Specimen B, a composition for review — Producing Curiosity', 'A composition specimen of the Claims operations case, for review by Sami Belina. The published case is its own page.', compositionPaths.claims)
  // The integration of the revelation capabilities (owner, 15 December 2026; DEC-16), on the same approved entry.
  if (claimsSpecimen) await page(`${compositionPaths.integrated.slice(1)}index.html`, { ...readingPageData(projection, 'entry', false, claimsSpecimen.id), composition: 'integrated' },
    'Claims operations · an integrated composition for review — Producing Curiosity', 'An integrated composition of the Claims operations case, for review by Sami Belina. The published case is its own page.', compositionPaths.integrated)
}
for (const entry of illustrativeEntries) await page(`${entry.path.slice(1)}index.html`, { ...readingPageData(inquiryProjection, 'entry', false, entry.id, inquirySpacePath), illustrative: true }, `${entry.title} — synthetic illustration · Producing Curiosity`, entry.summary, entry.path)
await page('404.html', readingPageData(projection, 'not-found', fixture), 'Page not found — Producing Curiosity', 'This reading is not available.')
// The foundation pages render into this exact marker; a template edit that moved it would otherwise empty every page silently.
if (!foundationTemplate.includes('<!--foundation-html--></div>')) throw new Error('Foundation prerender marker missing')
for (const [kind, metadata] of Object.entries(foundationPages)) {
  const html = withTheme(foundationTemplate, true, kind === 'system' ? palette.light.paper : palette.dark.paper).replace('<!--foundation-head-->', () => seoHead({ title: `${metadata.title} — Producing Curiosity`, description: metadata.description, route: metadata.path, indexable: indexableRoutes.includes(metadata.path),
    image: kind === 'writing' || kind === 'conjunction' ? editorialCards[kind] : undefined, jsonLd: [
    ...(kind !== 'conjunction' && kind !== 'about' ? [{ '@type': kind === 'writing' ? 'CollectionPage' : kind === 'contact' ? 'ContactPage' : 'WebPage', '@id': `${siteOrigin}${metadata.path}#page`, name: metadata.title, url: siteOrigin + metadata.path, description: metadata.description, isPartOf: websiteRef, author: personRef }] : []),
    ...(kind === 'about' ? [{ '@type': 'ProfilePage', '@id': `${siteOrigin}${metadata.path}#page`, url: siteOrigin + metadata.path, name: metadata.title, mainEntity: { ...personRef, '@type': 'Person', name: personSchema.name, url: personSchema.url }, isPartOf: websiteRef }] : []),
    // A Field Notes essay: an article by the author, dated as the manuscript dates itself.
    ...(kind === 'conjunction' ? [{ '@type': 'Article', '@id': `${siteOrigin}${metadata.path}#article`, headline: conjunctionConjecture.title, alternativeHeadline: conjunctionConjecture.subtitle, description: metadata.description, url: siteOrigin + metadata.path, mainEntityOfPage: siteOrigin + metadata.path, author: personRef, publisher: personRef, isPartOf: websiteRef, inLanguage: 'en', dateCreated: conjunctionConjecture.written, dateModified: conjunctionConjecture.revised, genre: 'Essay', image: siteOrigin + editorialCards.conjunction.path }] : []),
    breadcrumbs([{ name: 'Home', path: '/' }, ...(kind === 'conjunction' ? [{ name: 'Field Notes', path: foundationPages.writing.path }] : []), { name: metadata.title, path: metadata.path }]),
  ] }))
    .replace('data-page=""', `data-page="${kind}"`)
    // Practice shows Test. Show. Enable. on the Claims case, from that case's approved record; the client reads it back.
    .replace('<!--foundation-html--></div>', () => {
      const data: FoundationData = kind === 'practice' ? { practiceExample: practiceExampleOf(reading.entries) } : kind === 'studies' ? { studies: { caseCount: reading.entries.length, paths: studyPaths(reading.entries) } } : kind === 'spiral' || kind === 'encounter' ? { spiral: { caseCount: reading.entries.length, paths: studyPaths(reading.entries), origins, ...(encounter || kind === 'encounter' ? { encounter: true, inquiries } : {}) } } : kind === 'questions' ? { questions: questionFieldData } : kind === 'revelation' ? { questions: questionFieldData, revelation: revelationData } : {}
      const json = Object.values(data).some(Boolean) ? `<script type="application/json" id="foundation-data">${escapeJson(data)}</script>` : ''
      return `${renderToString(<FoundationPage kind={kind as FoundationKind} data={data}/>)}</div>${json}`
    })
  const target = path.join(output, metadata.path.slice(1), 'index.html')
  await mkdir(path.dirname(target), { recursive: true }); await writeFile(target, html)
}
// Deep-dive frame: the Worker serves it only after a password check (worker/deep-dive.ts). No private content.
{
  const html = withTheme(foundationTemplate, true).replace('<!--foundation-head-->', () => seoHead({ title: 'Deep dive — Producing Curiosity', description: 'Password-protected deep dives.', indexable: false }))
    .replace('<!--foundation-html-->', () => renderToString(<DeepDiveShell/>))
  await mkdir(path.join(output, 'deep-dive', '_shell'), { recursive: true })
  await writeFile(path.join(output, 'deep-dive', '_shell', 'index.html'), html)
}
// Owner-review shells (About, Learning) exist only in the local fixtures build.
const proposalRoutes: string[] = []
if (fixture) for (const [kind, metadata] of Object.entries(proposalPages)) {
  const html = withTheme(foundationTemplate, true).replace('<!--foundation-head-->', () => seoHead({ title: `${metadata.title} — Producing Curiosity`, description: metadata.description, route: metadata.path, indexable: false }))
    .replace('<!--foundation-html-->', () => renderToString(<ProposalPage kind={kind as ProposalKind}/>))
  await mkdir(path.join(output, metadata.path), { recursive: true })
  await writeFile(path.join(output, metadata.path, 'index.html'), html)
  proposalRoutes.push(metadata.path)
}
const redirects = projection.aliases.filter(alias => alias.kind === 'path').map(alias => `${alias.path} ${projection.entries.find(entry => entry.id === alias.targetId)!.path} 301`)
// Readers look for “work” and “case studies”; both names lead to the collection.
redirects.push('/work/ /investigations/ 301', '/work /investigations/ 301', '/case-studies/ /investigations/ 301', '/case-studies /investigations/ 301')
await writeFile(path.join(output, '_redirects'), `${redirects.join('\n')}\n`)
for (const asset of verifyPublicAssets(projection, id => {
  const asset = projection.assets.find(item => item.id === id)!
  return readFileSync(path.join('content/public-media', path.basename(asset.url)))
})) {
  const target = path.join(output, asset.url.slice(1)); await mkdir(path.dirname(target), { recursive: true }); await writeFile(target, asset.bytes)
}
await writeFile(path.join(output, 'public-content.json'), JSON.stringify(projection))
// The living field's still: the same subject and recipe as the live renderer, at its rest frame, coloured from the
// tokens. An image cannot read CSS variables, so the build writes the values in, read through scripts/palette.ts.
{
  const colour = (value: string) => { const rgb = parseColour(value); if (!rgb) throw new Error(`living field: unreadable colour ${value}`); return rgb }
  const destinations = fieldDestinations(reading.entries.length)
  const model = fieldModel(livingFieldSubject(destinations, statedMemberships(destinations)))
  const svg = fieldStillSvg(model, fieldPalette({ spectral: rampAnchors('spectral').map(colour), silver: rampAnchors('silver').map(colour), ground: colour(palette.dark.paper), turn: colour(palette.dark['signal-art']) }))
  const target = path.join(output, livingFieldStillPath.slice(1)); await mkdir(path.dirname(target), { recursive: true }); await writeFile(target, svg)
  // The field studies' stills (/system/field-studies/, noindex): the same recipe as their live renderer, at rest.
  const anchors = { spectral: rampAnchors('spectral').map(colour), silver: rampAnchors('silver').map(colour), ground: colour(palette.dark.paper), turn: colour(palette.dark['signal-art']) }
  const tones = studyPalette(anchors)
  const subjects = { families: familiesSubject(destinations, statedMemberships(destinations)), paths: pathsSubject(studyPaths(reading.entries)), domains: domainsSubject(domainNames) } as const
  for (const [study, subject] of Object.entries(subjects) as [keyof typeof subjects, (typeof subjects)[keyof typeof subjects]][]) {
    const still = path.join(output, studyStillPath(study).slice(1)); await mkdir(path.dirname(still), { recursive: true })
    await writeFile(still, studyStillSvg(studyModel(subject), study, tones, anchors.ground))
  }
  // The living spiral's two stills (/system/living-spiral/, noindex): wide and portrait, from the live renderer's recipe.
  const spiral = spiralModel(spiralSubject({ points: destinations, placements: spiralPlacements, relations: statedMemberships(destinations), paths: studyPaths(reading.entries), zones: zoneNames }))
  const spiralColours = spiralPalette({ ...anchors, cyanotype: rampAnchors('cyanotype').map(colour) })
  for (const still of ['wide', 'portrait'] as const) {
    const target = path.join(output, spiralStillPaths[still].slice(1)); await mkdir(path.dirname(target), { recursive: true })
    await writeFile(target, spiralStillSvg(spiral, spiralColours, still))
  }
  // First-party rendering, same model and palette as Home. Alt text in LivingSpiral.
  const homeLight = spiralPalette({ ...anchors, cyanotype: rampAnchors('cyanotype').map(colour) }, 'optical')
  const arrival = { progress: heroTravel(0, 0), speed: 0 }
  await writeFile(path.join(output, inquiryStill.slice(1)), spiralStillSvg(spiral, homeLight, 'portrait', undefined, (view, stage) => {
    frameOrbit(stage, arrival.progress)
    return orbitView(view, arrival)
  }))
  // The question field's stills (/system/question-field/, noindex): the question arrangement over the same spiral.
  const questions = questionFieldModel(questionFieldSubject(questionFieldInput), spiral)
  for (const still of ['wide', 'portrait'] as const) {
    const target = path.join(output, questionStillPaths[still].slice(1)); await mkdir(path.dirname(target), { recursive: true })
    await writeFile(target, questionFieldStillSvg(spiral, questions, spiralColours, still))
  }
}
if (preview) await writeFile(path.join(output, '_headers'), '/*\n  X-Robots-Tag: noindex\n')
await writeFile(path.join(output, 'route-manifest.json'), JSON.stringify({ schemaVersion: 1, fixture: preview, ...(candidate || encounter ? { candidate: true } : {}), routes: [...routes.map(publicPath), ...proposalRoutes.map(publicPath)], fragments: fragmentRedirects }))
await writeFile(path.join(output, 'search-index.json'), JSON.stringify(projection.entries.map(({ id, path, title, summary }) => ({ id, path, title: plainText(title), summary: plainText(summary) }))))
await writeFile(path.join(output, 'graph-index.json'), JSON.stringify({ nodes: projection.entries.map(({ id, path, title, kind }) => ({ id, path, title: plainText(title), kind })), edges: projection.relationships.filter(relationship => !relationship.exploration) }))
if (indexableRoutes.some(route => !routes.includes(route))) throw new Error('Sitemap route missing from public inventory')
await emitSocialImages(output)
await writeFile(path.join(output, 'sitemap.xml'), sitemapXml(indexableRoutes))
if (indexableRoutes.length) await writeFile(path.join(output, 'llms.txt'), llmsText(projection))
await mkdir('docs/codex/generated', { recursive: true })
if (publicBase() === '/' && !preview) await writeFile('docs/codex/generated/migration-ledger.json', JSON.stringify(migrationLedger(home), null, 2)+'\n')
// No generic Vite shell may turn an unknown URL into a soft 200.
await rm(path.join(output, 'reading.html'))
await rm(path.join(output, 'foundation.html'))
console.log(`Prerendered ${routes.length} routes (${fixture ? 'explicit local synthetic fixtures' : candidate || encounter ? 'LOCAL UNAPPROVED CANDIDATE PREVIEW; never deploy' : projection.entries.length ? `production; ${projection.entries.length} approved entries` : 'production-safe; no approved canonical content'}).`)
