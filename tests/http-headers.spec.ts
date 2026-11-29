import { expect, test } from '@playwright/test'
import { readdir } from 'node:fs/promises'

/** public/_headers as served: fingerprinted assets are cached for a year; every response refuses MIME sniffing. */
const origin = 'http://127.0.0.1:4175'

test('fingerprinted assets are immutable for a year; pages still revalidate', async ({ request }) => {
  const assets = (await readdir('dist/assets')).filter(file => /\.(js|css|woff2)$/.test(file))
  for (const file of [assets.find(f => f.endsWith('.js')), assets.find(f => f.endsWith('.css')), assets.find(f => f.endsWith('.woff2'))]) {
    const response = await request.get(`${origin}/assets/${file}`)
    expect(response.status(), file).toBe(200)
    expect(response.headers()['cache-control'], file).toBe('public, max-age=31536000, immutable')
    expect(response.headers()['x-content-type-options'], file).toBe('nosniff')
  }
  const page = await request.get(`${origin}/`)
  expect(page.headers()['cache-control'] ?? '').not.toContain('immutable')
  expect(page.headers()['x-content-type-options']).toBe('nosniff')
  expect(page.headers()['referrer-policy']).toBe('strict-origin-when-cross-origin')
})
