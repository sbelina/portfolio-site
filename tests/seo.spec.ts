import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { seoHead, homeTitle, homeDescription, siteOrigin, personSchema } from '../scripts/seo'
import { projects } from '../src/data'

test('metadata escapes content and rejects off-site canonical routes', () => {
  const head = seoHead({ title: 'A "quote" <script>', description: 'A & B < C', route: '/example/', indexable: true })
  expect(head).toContain('A &quot;quote&quot; &lt;script&gt;')
  expect(head).toContain('A &amp; B &lt; C')
  expect(head).not.toContain('<script>')
  expect(() => seoHead({ title: 'x', description: 'x', route: '//elsewhere.example/', indexable: true })).toThrow(/local absolute path/)
})

test('production documents have one consistent metadata set and factual site schema', async () => {
  for (const [file, route, indexable] of [
    ['index.html', '/', true],
    ['investigations/index.html', '/investigations/', true],
    ['investigations/claims-operations/index.html', '/investigations/claims-operations/', true],
    ['writing/index.html', '/writing/', true],
    ['experiments/reveal-hidden-work/index.html', '/experiments/reveal-hidden-work/', true],
    ['practice/index.html', '/practice/', true],
    ['patterns/index.html', '/patterns/', true],
    ['system/index.html', '/system/', false],
    ['404.html', undefined, false],
  ] as const) {
    const html = await readFile(`dist/${file}`, 'utf8')
    expect(html.match(/<title>/g)).toHaveLength(1)
    for (const name of ['description', 'robots', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
      expect(html.match(new RegExp(`<meta name="${name}"`, 'g'))).toHaveLength(1)
    }
    for (const name of ['og:title', 'og:description', 'og:image', 'og:image:alt']) {
      expect(html.match(new RegExp(`<meta property="${name}"`, 'g'))).toHaveLength(1)
    }
    expect(html).toContain(`name="robots" content="${indexable ? 'follow' : 'noindex, follow'}"`)
    if (route) expect(html).toContain(`rel="canonical" href="${siteOrigin}${route}"`)
    else expect(html).not.toContain('rel="canonical"')
    if (file === 'index.html') {
      expect(html).toContain(homeTitle.replaceAll('&', '&amp;'))
      expect(html).toContain(homeDescription)
      const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)![1])
      // The site and the person it is about: public, owner-supplied facts only.
      expect(schema).toEqual({ '@context': 'https://schema.org', '@graph': [
        { '@type': 'WebSite', '@id': `${siteOrigin}/#website`, name: 'Producing Curiosity', url: `${siteOrigin}/`, description: homeDescription, inLanguage: 'en', author: { '@id': personSchema['@id'] }, publisher: { '@id': personSchema['@id'] } },
        personSchema,
      ] })
    }
  }
})

test('llms.txt maps only what the sitemap already publishes, from approved content', async () => {
  const llms = await readFile('dist/llms.txt', 'utf8')
  const sitemap = await readFile('dist/sitemap.xml', 'utf8')
  const urls = [...llms.matchAll(/\]\((https:[^)]+)\)/g)].map(match => match[1])
  expect(urls.length).toBeGreaterThan(10)
  for (const url of urls) expect(sitemap, url).toContain(`<loc>${url}</loc>`)
  for (const entry of JSON.parse(await readFile('dist/public-content.json', 'utf8')).entries) expect(llms).toContain(`${siteOrigin}${entry.path}`)
  expect(llms).toMatch(/^# Producing Curiosity: Sami Belina/)
  expect(existsSync('dist-fixtures/llms.txt')).toBe(false)
})

test('sitemap lists only indexable canonical public documents and fixtures never contribute', async () => {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8')
  expect([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])).toEqual([`${siteOrigin}/`, `${siteOrigin}/experiments/reveal-hidden-work/`, `${siteOrigin}/practice/`, `${siteOrigin}/patterns/`, `${siteOrigin}/writing/`, `${siteOrigin}/about/`, `${siteOrigin}/work-with-me/`, `${siteOrigin}/writing/conjunction-conjecture/`, `${siteOrigin}/contact/`, `${siteOrigin}/investigations/`, ...['claims-operations', 'brand-research', 'enterprise-ai', 'telematics', 'civic-service', 'accessibility-ai', 'operational-friction', 'knowledge-binder', 'knowledge-publishing'].map(slug => `${siteOrigin}/investigations/${slug}/`)])
  expect(await readFile('dist-fixtures/sitemap.xml', 'utf8')).not.toContain('<loc>')
  const manifest = JSON.parse(await readFile('dist-fixtures/route-manifest.json', 'utf8'))
  for (const route of manifest.routes) {
    expect(await readFile(`dist-fixtures${route}index.html`, 'utf8')).toContain('name="robots" content="noindex, follow"')
  }
  expect(await readFile('dist-fixtures/_headers', 'utf8')).toContain('/*\n  X-Robots-Tag: noindex')
  expect(await readFile('dist/_headers', 'utf8')).toContain('https://:version.:subdomain.workers.dev/*\n  X-Robots-Tag: noindex')
  expect(await readFile('dist/robots.txt', 'utf8')).toContain(`Sitemap: ${siteOrigin}/sitemap.xml`)
})

test('homepage portfolio and durable experiment link are readable with JavaScript disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('http://127.0.0.1:4174/')
  for (const project of projects) await expect(page.getByRole('heading', { name: project.title, exact: true })).toBeVisible()
  await page.locator('.site-footer').getByRole('link', { name: 'Reveal the hidden work →', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Reveal the hidden work', exact: true })).toBeVisible()
  await context.close()
})

test('Bing Webmaster Tools verification file is served from the site root', async ({ request }) => {
  const response = await request.get('http://127.0.0.1:4175/BingSiteAuth.xml')
  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toContain('xml')
  expect(await response.text()).toMatch(/<user>[0-9A-F]{32}<\/user>/)
  expect(await readFile('dist/sitemap.xml', 'utf8')).not.toContain('BingSiteAuth')
})

test('sitemap serializer follows additions, renames, removals and escaped paths', async ({ page }) => {
  const { sitemapXml } = await import('../scripts/seo')
  const parse = (paths: string[]) => page.evaluate(xml => {
    const doc = new DOMParser().parseFromString(xml, 'application/xml')
    if (doc.querySelector('parsererror')) throw new Error('Invalid sitemap')
    return Array.from(doc.querySelectorAll('loc'), loc => loc.textContent)
  }, sitemapXml(paths))
  for (const paths of [['/'], ['/', '/a&b/'], ['/', '/renamed/'], [], ['/renamed/']])
    expect(await parse(paths)).toEqual(paths.map(path => siteOrigin + path))
  for (const path of ['//host.example/', '/a/../b/', '/a?x=y', '/a#part', '/\\host.example/'])
    expect(() => sitemapXml([path])).toThrow()
  expect(() => sitemapXml(['/', '/'])).toThrow(/Duplicate/)
})

test('the complete public inventory agrees with canonical, social, sitemap and response controls', async ({ page, request }) => {
  test.setTimeout(90000)
  const root = 'http://127.0.0.1:4175'
  const { routes, fixture } = await (await request.get(root + '/route-manifest.json')).json()
  expect(fixture).toBe(false)
  const sitemap = await request.get(root + '/sitemap.xml')
  expect(sitemap.headers()['content-type']).toContain('xml')
  const locations = await page.evaluate(xml => {
    const doc = new DOMParser().parseFromString(xml, 'application/xml')
    if (doc.querySelector('parsererror') || doc.documentElement.namespaceURI !== 'http://www.sitemaps.org/schemas/sitemap/0.9')
      throw new Error('Invalid sitemap namespace or XML')
    return Array.from(doc.querySelectorAll('loc'), node => node.textContent!)
  }, await sitemap.text())
  const eligible = new Set(locations)
  expect(eligible.size).toBe(locations.length)
  const titles = new Set<string>(), descriptions = new Set<string>(), incoming = new Set<string>()
  const images = new Set<string>()
  for (const route of routes) {
    const response = await request.get(root + route, { maxRedirects: 0 })
    expect(response.status(), route).toBe(200)
    expect(response.headers()['content-type']).toContain('text/html')
    const canonical = siteOrigin + route
    const result = await page.evaluate(({ html, canonical }) => {
      const doc = new DOMParser().parseFromString(html, 'text/html')
      const meta = (key: string) => Array.from(doc.querySelectorAll<HTMLMetaElement>(`meta[name="${key}"],meta[property="${key}"]`), n => n.content)
      const graph = Array.from(doc.querySelectorAll('script[type="application/ld+json"]')).flatMap(el => JSON.parse(el.textContent!)['@graph'])
      return {
        title: doc.title, desc: meta('description'), robots: meta('robots'),
        canonical: Array.from(doc.querySelectorAll('link[rel=canonical]'), el => el.getAttribute('href')),
        og: meta('og:url'), ogTitle: meta('og:title'), ogDesc: meta('og:description'), image: meta('og:image'),
        alt: meta('og:image:alt'), twitter: meta('twitter:image'), twitterAlt: meta('twitter:image:alt'),
        pages: graph.filter(n => n.url && n['@type'] !== 'Person').map(n => n.url),
        links: Array.from(doc.links, a => new URL(a.getAttribute('href')!, canonical).href.split(/[?#]/)[0]),
      }
    }, { html: await response.text(), canonical })
    if (!eligible.has(canonical)) {
      expect(result.robots.join() + response.headers()['x-robots-tag'], route).toContain('noindex')
      continue
    }
    expect(response.headers()['x-robots-tag'] ?? '').not.toContain('noindex')
    expect(result.robots).toEqual(['follow'])
    expect(result.canonical).toEqual([canonical])
    expect(result.og).toEqual([canonical])
    expect(result.ogTitle).toEqual([result.title])
    expect(result.ogDesc).toEqual(result.desc)
    expect(result.pages, route).toEqual([canonical])
    expect(result.desc).toEqual([expect.stringMatching(/\S/)])
    expect(result.alt).toEqual([expect.stringMatching(/\S/)])
    expect(result.twitterAlt).toEqual(result.alt)
    expect(result.twitter).toEqual(result.image)
    expect(result.image).toHaveLength(1)
    images.add(result.image[0])
    titles.add(result.title)
    descriptions.add(result.desc[0])
    result.links.filter(link => link !== canonical).forEach(link => incoming.add(link))
  }
  expect(titles.size).toBe(eligible.size)
  expect(descriptions.size).toBe(eligible.size)
  expect(locations.filter(url => !incoming.has(url))).toEqual([])
  for (const src of images) {
    expect(new URL(src).origin).toBe(siteOrigin)
    const image = await request.get(root + new URL(src).pathname)
    expect(image.status()).toBe(200)
    expect(image.headers()['content-type']).toContain('image/png')
    const bytes = await image.body()
    expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1200, 630])
  }
})
