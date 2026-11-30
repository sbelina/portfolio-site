import { expect, test } from '@playwright/test'
import { inquirySpaceFormerPath, inquirySpacePath, inquirySpacePhrase } from '../src/inquiry-space/paths'

/** The space is named Inquiries; its first name, the owner's phrase, now explains it, and the old address moves permanently. */
const origin = 'http://127.0.0.1:4175'

test('the space is called Inquiries, and the French phrase explains it', async ({ request }) => {
  const html = await (await request.get(origin + inquirySpacePath)).text()
  expect(html).toMatch(/<h1[^>]*>Inquiries<\/h1>/)
  expect(html).toContain('<title>Inquiries*')
  expect(html).toContain(`<i lang="fr">${inquirySpacePhrase}</i>: a space for what you notice before you know what you’re looking at.`)
})

test('the former address redirects permanently to Inquiries, with or without the slash, keeping the query', async ({ request }) => {
  for (const path of [inquirySpaceFormerPath, inquirySpaceFormerPath.slice(0, -1), `${inquirySpaceFormerPath}?from=link`]) {
    const response = await request.get(origin + path, { maxRedirects: 0 })
    expect(response.status(), path).toBe(301)
    const location = new URL(response.headers().location)
    expect(location.pathname).toBe(inquirySpacePath)
    expect(location.search).toBe(path.includes('?') ? '?from=link' : '')
  }
})
