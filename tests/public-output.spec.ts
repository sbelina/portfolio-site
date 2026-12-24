import { test, expect } from '@playwright/test'
import { readFile, access, readdir } from 'node:fs/promises'
import { auditPublic } from '../scripts/audit-public'
import {inquiryIllustrationProjection} from '../src/inquiry-space/illustration'
import { publicStaticRoutes } from '../src/public-routes'

const releaseSlugs = ['claims-operations', 'brand-research', 'enterprise-ai', 'telematics', 'civic-service', 'accessibility-ai', 'operational-friction', 'knowledge-binder', 'knowledge-publishing']

test('default production output contains no local fixtures or private drafts', async () => {
  await auditPublic('dist')
  const manifest = JSON.parse(await readFile('dist/route-manifest.json', 'utf8'))
  expect(manifest).toEqual({ schemaVersion: 1, fixture: false, routes: [...publicStaticRoutes, ...releaseSlugs.map(slug => `/investigations/${slug}/`), ...inquiryIllustrationProjection().entries.map(entry=>entry.path)], fragments: {} })
  // Check the rendered tree independently of the registry. The gated shell is never a destination.
  const pages = (await readdir('dist', { recursive: true }))
    .map(file => file.replaceAll('\\', '/'))
    .filter(file => /(^|\/)index\.html$/.test(file) && file !== 'deep-dive/_shell/index.html')
    .map(file => '/' + file.slice(0, -'index.html'.length))
  expect([...manifest.routes].sort()).toEqual(pages.sort())
  await expect(access('dist/builds')).rejects.toThrow()
  const content = JSON.parse(await readFile('dist/public-content.json', 'utf8'))
  expect(content.entries.map((entry: { slug: string }) => entry.slug)).toEqual(releaseSlugs)
  expect(content.relationships).toEqual([])
  await expect(access('dist/investigations/fixture-claims-handoff/index.html')).rejects.toThrow()
  await expect(access('dist/perspective/fixture-verse-spacing/index.html')).rejects.toThrow()
  await expect(access('dist/writing/review/the-bends.md')).rejects.toThrow()
  await expect(access('dist/docs/codex/page-review.json')).rejects.toThrow()
  await expect(access('dist/experiments/fixture-assumed-observed/index.html')).rejects.toThrow()
  await expect(access('dist/studio/index.html')).rejects.toThrow()
  await expect(access('dist/api/workspace')).rejects.toThrow()
  const home = await readFile('dist/index.html', 'utf8')
  expect(home).toContain('I help organizations catch problems <em class="pc-accent">early</em> and fix the real cause.')
  expect(home).toContain('Test. Show. Enable.')
  expect(home).toContain('<p class="hire-intro">I investigate whether the information organizations use to make decisions accurately represents the conditions people experience, and develop ways to close the gaps.</p>')
  expect(home).toContain('I investigate <em>what exists</em> to discover <em>what else is possible.</em>')
  expect(home).not.toContain('I swim upstream toward the problem.')
})
