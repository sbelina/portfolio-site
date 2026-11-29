# SEO / SEM review and release criteria

## Audit, 29 November 2026

**Scope.** The branch build (27 pages, PR #32) and the live site, checked the same day. Methods: a script over every built page (titles, descriptions, canonicals, robots, headings, Open Graph, structured data, image text, internal links, sitemap); live HTTP checks (status codes, redirects, headers, timing); Lighthouse 12.6 with mobile emulation on live and branch pages; layout shifts measured in a real browser; a public web search for the domain and the owner's name. **Not available:** Search Console or Bing Webmaster data, real-user Core Web Vitals, any ads account or keyword-volume data. No ranking, traffic or conversion figures are reported.

### Findings

| Priority | Finding | Evidence | Status |
| --- | --- | --- | --- |
| P0 (release) | Production runs an unmerged branch commit, not `main`. | Live CSS and JS match commit `2ba6e62` (28 Nov intro): its intro tiles, the scroll movement removed one commit later, the old cream palette. `main` has no font packages. Workers Builds on this branch only uploads preview versions (its GitHub check shows a preview URL), so the version was most likely promoted from the Cloudflare dashboard. | Owner to confirm. Merging PR #32 replaces it; otherwise roll back in Workers → Deployments. |
| P1 | Layout shift on the homepage for every first-time visitor (everyone arriving from search). | CLS 1.18 measured on live in a real browser: the page painted, then the intro was inserted above it and pushed the whole page down (1.0); the web fonts then reflowed the hero (0.15–0.19). | **Fixed on the branch:** the intro is an overlay over the page; both Latin faces preload on every page. Measured CLS 0 for a first visit, a return visit and a case page; Lighthouse CLS 0. |
| P1 | Little search visibility yet. | A web search found neither `producingcuriosity.com` nor "Sami Belina" (one engine, not Google; not proof). Bing verification file present; no Google verification seen (it may be DNS-based). | Owner: verify Google Search Console (DNS) and Bing Webmaster, submit the sitemap, request indexing of home, About and the nine case studies; link the site from LinkedIn (website and Featured), GitHub and any speaker or alumni listings. |
| P2 | Fingerprinted assets were not cached. | Live `/assets/*` (JS, CSS, fonts) served `max-age=0, must-revalidate`: every repeat visit re-checks every file. | **Fixed:** `/assets/*` is `public, max-age=31536000, immutable` (names change when content changes). Test: `tests/http-headers.spec.ts`. |
| P2 | Live console error (hydration #418) costs best practices (96). | Lighthouse on live. | Already fixed on the branch (100). |
| P2 | Lighthouse SEO 92 on live. | It flags the Cloudflare-managed `Content-Signal` lines in robots.txt as unknown directives. Google ignores unknown lines; search crawling is allowed. | Keep: it is the owner's AI-training policy. Branch pages score 100. |
| P3 | Trailing-slash redirect is temporary (307). | `/investigations/claims-operations` → 307. Set by `html_handling: force-trailing-slash`. | Low impact: canonicals and every internal link already use the slash. |
| P3 | 11 indexable titles run past about 60 characters. | Case titles 62–69 characters, all from the ` · Sami Belina` suffix; the descriptive part comes first, so only the name is cut. | Optional: drop the suffix on case pages. |
| P3 | Inquiries had no meta description. | Noindex page. | **Fixed.** |
| P3 | No security headers. | Live sends none. | **Added** `nosniff` and a referrer policy. HSTS is an owner decision (Cloudflare SSL/TLS → Edge Certificates). |

**Passing on the branch:** one H1 per page; unique titles and descriptions on all 17 indexable pages; canonicals absolute and matching on every indexable page; sitemap lists exactly the 17 indexable pages (nothing noindex, nothing missing); valid JSON-LD everywhere (WebSite and Person with `sameAs` LinkedIn, ProfilePage, CollectionPage, Article per case, breadcrumbs); Open Graph and Twitter cards with a per-case image on every indexable page; no images without text alternatives; no broken internal links; `lang` set; real 404; preview hosts send `X-Robots-Tag: noindex`; live responses in 0.2–0.3 s; Lighthouse accessibility, best practices and SEO 100 on the branch. Production performance on live: 99 (LCP 1.5–1.7 s).

**Rename (same day).** Je ne sais qu’a is now **Inquiries** at `/lab/atlas/inquiries/`; the old address answers 301 with the query kept (`tests/inquiries-rename.spec.ts`). The page is noindex, so there is no ranking to carry over.

### SEM (paid search) readiness

No ads account exists or was inspected, so this is readiness only.

- **Landing pages are ready in content:** the homepage states the offer in its H1 and has two actions; Contact accepts an intent (`/contact/?reason=organization`, `employment`, `research`), so ads can land on the matching form.
- **Blocker:** the Contact form still prepares an email in the visitor's own app until Email Routing and Turnstile are set up (`docs/codex/CONTACT-FORM.md`). Paid clicks would lose people at that step. Finish delivery first.
- **Measurement:** the site counts anonymous actions without cookies and promises no identifiers, so an ads conversion tag would contradict the privacy notice. If ads run, use UTM-tagged landing URLs and count landings by campaign in the existing counter. That adds a counted dimension and needs owner authorization.
- **Channel fit:** the audience is hiring managers and leaders. A small brand campaign on "Sami Belina" is cheap protection once the site is indexed; topic keywords ("applied research consultant", "service design research", "systems strategist", "claims process redesign") need Keyword Planner volumes before any spend. LinkedIn is likely a better paid channel for this audience than search.
- **Order:** indexing and Search Console first, contact delivery second, measurement agreement third, then a test budget.

---

## Earlier review, 24 October 2026

SEO/SEM specialist review, 24 October 2026. The integration lead first reverified the published hidden-work experiment and production `e52ec03`; the owner then explicitly requested review and integration of the older development branches as well as publication. This audit separates observed implementation, recommended changes and external marketing work. It does not approve private writing or create search-performance evidence.

## Inspected baseline

Fresh verified-HTTPS requests to the custom-domain homepage, `/experiments/reveal-hidden-work/`, robots, sitemap and an unknown route established:

| Finding | Baseline evidence | Priority / bounded response |
| --- | --- | --- |
| Homepage depends on JavaScript for substantive portfolio text | Raw homepage HTML contains identity/contact/loading fallback; the experiment already has useful initial HTML. | High: retain the older reading branch's prerendered homepage while preserving its actual browser intro. Search engines can render JavaScript, but not every crawler does. Serve the same visible portfolio, not a search-only rewrite. |
| Sitemap omits the published experiment | The served sitemap lists only the apex homepage. | Medium: derive canonical sitemap URLs from the public route inventory, including the real hidden-work page. Exclude404, alternate hosts, fixtures and empty collections. |
| Experiment social metadata is incomplete | Correct title, description and canonical exist; Open Graph and Twitter cards are absent. | Medium: generate complete, consistent page-specific metadata from one helper for home, reading pages and the experiment. Use the existing cleared social image; no invented image or evidence. |
| Public canonical conventions already exist | Both pages point to `https://producingcuriosity.com/` paths; unknown route returns404. | Preserve: trailing-slash canonical paths, unique descriptions/titles and real404 status. Do not canonicalize missing pages to the homepage. |
| Empty reading collection will become available after integration | Older branch has no approved canonical manuscripts; its `/investigations/` page truthfully states this. | Medium: keep it readable and `noindex`; omit it from sitemap until it contains selected approved entries. Never fill it with synthetic case studies merely for search. |
| Deployment aliases duplicate public pages | Production Worker and immutable/branch preview hosts serve the same compiled content. | Medium: keep production canonicals and add host-scoped `X-Robots-Tag: noindex` for `*.*.workers.dev`, verified on actual hosted responses. This is indexing policy, not access control. |
| No observed marketing account data | No connected Search Console, Google Ads or analytics account was supplied or inspected. | External dependency: technical readiness and a proposed SEM brief only. No rank, traffic, search volume, conversion, campaign or improved-comprehension result can be reported. |

The served robots file also contains Cloudflare-managed content signals and training-crawler restrictions before the repository's generic allow/sitemap stanza. Google Search crawling is not generically blocked by the observed rules. Preserve this account policy; changing the repository file is not a reason to override it, and training-crawler preferences are separate from Search indexing.

## Content and architecture recommendations

Use the site's existing professional and investigative language: Sam/Sami Belina, Producing Curiosity, service design, research, organizational systems, upstream problem definition and hidden work where the current visible text supports them. Keep navigation labels clear. Do not stuff queries into prose, invent credentials, repeat disputed metrics in metadata or turn illustrative content into purported case evidence.

Use a shared build-time metadata contract rather than divergent JSX/head copies. It should create one title, description, absolute canonical, Open Graph URL/title/description/image/alt, and Twitter card/title/description/image/alt for each public page. The existing social image is a general portfolio image, not an artifact proving an experiment's result. Ensure escaping and safe JSON serialization for content-derived metadata. Source dates, if present, must come from approved content revisions; build time is not `datePublished` or a trustworthy `lastmod`.

Minimal home `WebSite` JSON-LD may identify the real site name and canonical URL. A truthful page-level `WebPage` may describe the experiment. Schema must match visible content. Do not add reviews, ratings, awards, business addresses, credentials, invented outcomes, a nonexistent search action, or promises of rich-result eligibility. Person details should be limited to already published facts if used at all. This review recommends the smaller `WebSite` representation rather than an unnecessary entity inventory.

Retain direct entry URLs, aliases, semantic links, explained backlinks, page-specific payloads and useful initial HTML from the older branch. Do not send unrelated article bodies to every page for a search crawler. A published entry may enter the sitemap/search index only through the selected public projection. Fixtures need explicit `noindex` in their local artifact and must remain absent from production. Local studio code, protected previews, originals, credentials and approved-but-unpublished candidates must remain outside public artifacts and sitemap. `robots.txt`, hidden links and `noindex` never make private material safe to publish.

Cloudflare's documented static-assets `_headers` rule supports this deployment without introducing a new Worker runtime:

```text
https://:version.:subdomain.workers.dev/*
  X-Robots-Tag: noindex
```

Its hostname placeholders match a label between periods, covering the current Worker and its version/branch aliases while leaving the apex custom domain untouched. Verify on preview, Worker and apex HTTPS responses; local pathname-only tests do not establish host-scoped behavior. Do not block these public aliases in robots while expecting a crawler to read `noindex`.

## Proposed SEM brief, not an active campaign

| Search intent | Candidate language to research | Existing honest destination | Evidence needed before spending |
| --- | --- | --- | --- |
| Navigational / referral | Producing Curiosity; Sami Belina; Sam Belina portfolio | Curated homepage and contact | Owner account access and actual branded query observations. |
| Professional problem / collaboration | Service design research; organizational systems research; upstream problem definition | Current work and practice sections, with clear contact path | Owner-defined audience, geography, offer, budget, approved case wording, relevant landing-page and conversion review. |
| Exploratory ideas | Hidden work; assumptions and evidence; connected systems thinking | Clearly labeled experiment and future approved reading entries | Actual query relevance and reader tasks. Illustrative content must not masquerade as demonstrated client outcomes. |

These are research candidates, not measured keywords or launched ad groups. Inspect Keyword Planner and Search Console data with authorized access before selecting terms, predicting reach or making budget recommendations. Any future ad must accurately describe the available service and landing page. Do not purchase ads, create campaigns, install remarketing, add tracking or invent conversion data in this release.

First measurement task: once owner-verified Search Console access exists, submit the generated canonical sitemap, inspect homepage/experiment URLs and record actual index coverage/query data with dates. Search engines choose whether and how to index; a technically valid build cannot prove indexing, ranking or rich-result display. If voluntary reader evaluation or conversion measurement is introduced later, define consent, events and interpretation before instrumenting it. Contact availability is implemented; a functioning attribution/conversion system is not established by an email link.

## Primary references inspected

Fetched over verified HTTPS during this review:

- [Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics): describes crawling/rendering and recommends server rendering or prerendering where appropriate; not all bots run JavaScript.
- [Google canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls): consistent canonical signals and canonical sitemap URLs; canonicalization is a search-engine decision.
- [Google noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing): HTML meta or response header can prevent indexing; crawlers must be able to retrieve the directive.
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap): list canonical URLs; do not fabricate last-modified dates; sitemap submission is a discovery hint.
- [Google structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies): mark up visible, representative content; valid markup does not guarantee a search feature.
- [Google site names](https://developers.google.com/search/docs/appearance/site-names): home-page `WebSite` data can indicate a preferred site name.
- [Cloudflare static-assets headers](https://developers.cloudflare.com/workers/static-assets/headers/): absolute-host patterns and the documented `workers.dev` noindex example above.
- [Google Ads Keyword Planner refinement](https://support.google.com/google-ads/answer/6325025): research/refine proposed terms within the authorized account; no private keyword-planning data was obtained here.

## Release acceptance and approval status

Acceptance: exact integrated public artifact includes substantive prerendered home content, correct unique metadata, valid escaped JSON-LD, canonical-only sitemap with the real experiment, empty collection/fixture/404 indexing exclusions, correct URL/alias behavior, host-scoped alias noindex, no private leaks, retained intro/p5/accessibility behavior and successful type/build/artifact/packaging/browser checks. Independently inspect the resulting commit and hosted preview, then production separately. Record automated browser checks separately from human accessibility or reader evaluation.

## Final SEO/SEM approval

**APPROVE scoped publication of exact integrated implementation `1f1cbb81e9ac9c5e7a193ee0bc0ce0074ab67947`, subject to the integration lead's remote CI gate.** Source and generated-artifact inspection found no remaining substantive SEO issue. The implementation now prerenders the portfolio, shares escaped page metadata, adds accurate home-only `WebSite` JSON-LD, generates the sitemap from indexable public documents, excludes the empty collection/fixtures/404 from indexing, preserves existing routes and keeps private writing out of public artifacts. The static sitemap copy was removed so it cannot silently diverge from the generated inventory.

Independent verified-HTTPS preview checks against [immutable version `f29915d6`](https://f29915d6-portfolio-site.sami-belina.workers.dev/) and the [branch alias](https://feat-integrated-seo-release-portfolio-site.sami-belina.workers.dev/) confirmed:

- Both preview hosts return `X-Robots-Tag: noindex`; the immutable homepage and experiment carry their canonical production URLs and useful initial HTML.
- The empty `/investigations/` document has `noindex, follow` in HTML. The sitemap lists exactly the canonical homepage and real hidden-work experiment, with no synthetic article or empty collection URLs.
- Home metadata has one descriptive title and one consistent metadata set. Its parsed JSON-LD is `WebSite`, with the actual visible site name and canonical URL. The experiment has its own accurate title, description and sharing metadata.
- An unknown preview URL returns404. The currently published apex remains200 without a deployment-wide `X-Robots-Tag: noindex`, so preview exclusion did not change the existing production hostname's indexing policy.

The reviewer also inspected the integration lead's logs:96 public tests and10 local private-workflow tests passed; a real local Worker restart preserved the synthetic D1 draft across fresh login; seven final affected footer/SEO checks and deployment packaging passed. These are technical checks. Remote CI and the final merged production response, including the production Worker hostname's new noindex header and the apex's absence of it, must still be verified by the integration lead. A documentation-only approval record does not change the approved runtime.

No Search Console submission, verified live search-index status, keyword-volume data, Google Ads campaign, paid spend, tracking installation, ranking lift or conversion result is claimed. The SEM brief above remains proposed research requiring owner-authorized account data. This approval does not publish private manuscripts or establish a hosted CMS workflow, human accessibility conformance or reader-comprehension outcome.

## On-page SEO completion — 19 November 2026 (review branch, not yet live)

The owner asked to “do all the SEO”, including adding Person structured data. This work is on `claude/jolly-turing-noyo4q` (draft PR #17) and reaches search engines only after an approved merge and deployment.

**Live state checked on 19 November.** Verified over HTTPS against producingcuriosity.com:

- `robots.txt` allows search and lists the sitemap. Cloudflare-managed rules block AI-training crawlers but not Googlebot or Bingbot.
- The sitemap lists `/`, `/practice/`, `/patterns/` and `/experiments/reveal-hidden-work/`.
- The homepage has a canonical address, `index, follow`, Open Graph and Twitter tags, and WebSite structured data.
- `workers.dev` hosts send `X-Robots-Tag: noindex`.
- The social image loads.

**Changed on the branch:**

| Item | Before | After |
| --- | --- | --- |
| Home title | Sami Belina — Research Strategy, Organizational Effectiveness & Service Design | Sami Belina — Research & Innovation Strategist (matches LinkedIn) |
| Home description | 180 characters (truncated in results), older role terms | 148 characters, LinkedIn specialties. Kept under about 155 characters so results show it whole (a test enforces this). |
| Structured data | WebSite only | `@graph`: WebSite, with author and publisher set to a **Person** (Sami Belina, `jobTitle` Research & Innovation Strategist, `sameAs` LinkedIn, `knowsAbout` the LinkedIn specialties plus research strategy, organizational effectiveness, innovation strategy and human systems research). No email address or employer. |
| Social preview (1200 × 630) | 6 November positioning and lead | Name and identity, the H1, the LinkedIn tagline and specialties, Test. Show. Enable. Alt text updated to match. |

The earlier recruiting terms *research strategy* and *organizational effectiveness* now appear in the Person `knowsAbout` list, so they stay machine-readable without changing the visible LinkedIn-matched header.

**Page audit on the built output:**

- Every page has one `<title>`, one description, one H1, and a unique title.
- Indexable pages: `/`, `/practice/`, `/patterns/` and `/experiments/reveal-hidden-work/`, each with a canonical address and in the sitemap.
- Deliberately `noindex`: the Investigations collection (empty until a case is approved), the Observatory, Atlas, Je ne sais qu’a, Edge Case, the specimen, illustrations and the 404 page.

**Owner steps after the merge is live.** These need the owner’s accounts; no agent has access:

1. **Google Search Console:** submit `https://producingcuriosity.com/sitemap.xml` under Sitemaps. Then use URL Inspection on the homepage and choose Request indexing.
2. **Bing Webmaster Tools:** the owner chose XML-file verification on 20 November. `public/BingSiteAuth.xml` (the owner’s Bing token, which is meant to be public) is served at `/BingSiteAuth.xml`, and a test checks that. It goes live with the merge; click **Verify** in Bing after that, then submit the sitemap there too. Bing also covers DuckDuckGo and other Bing-backed engines.
3. **LinkedIn Post Inspector** (linkedin.com/post-inspector): inspect `https://producingcuriosity.com/` to refresh LinkedIn’s cached title and image. Do the same in any other platform’s share debugger.
4. **Optional:** Cloudflare *Crawler Hints* (Caching → Configuration) notifies IndexNow-based engines when pages change.
5. **After a few days:** record Search Console *Pages* (index coverage) and *Performance* (queries, impressions, clicks) with dates. Only then can visibility claims be made.

**Not done, and why.**

- No search-index status, ranking or traffic is claimed; there is no account access.
- SEM remains the proposed brief above. No campaign, spend, tracking or keyword-volume data exists, and none should be created without the owner’s explicit approval and account access.
