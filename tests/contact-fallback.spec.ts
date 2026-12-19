import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { recruiterContact } from '../src/content/recruiter'

/**
 * The contact form never leaves a visitor stuck (owner, 30 November): until server delivery is configured,
 * "Prepare email" opens the visitor's email app, so the address is always shown as text, and the prepared
 * message can be copied for any email account.
 */
const origin = 'http://127.0.0.1:4175'

test('the address is on the page as text, even without JavaScript', async () => {
  const html = await readFile('dist/contact/index.html', 'utf8')
  const text = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ')
  expect(text).toContain(recruiterContact.email)
  // The employment entrance puts the direct address before every form field.
  const direct = html.match(/<p class="pc-contact-direct">([\s\S]*?)<\/p>/)?.[1]
  expect(direct).toContain(`href="mailto:${recruiterContact.email}">${recruiterContact.email}</a>`)
  expect(html.indexOf('class="pc-contact-direct"')).toBeLessThan(html.indexOf('<form'))
})

test('after Prepare email, the message can be copied for any email account', async ({ page, browserName }) => {
  if (browserName === 'chromium') await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto(`${origin}/contact/?reason=employment`)
  await page.getByLabel('Your name').fill('A. Visitor')
  await page.getByLabel('Your email').fill('visitor@example.org')
  await page.getByLabel('Tell me about the role or initiative.').fill('We are hiring for a process improvement role.')
  // The mailto navigation is the visitor's email app; stop it here so the page stays put.
  await page.route('mailto:*', route => route.abort())
  await page.getByRole('button', { name: 'Prepare email' }).click()
  const prepared = page.locator('.pc-contact-prepared')
  await expect(prepared).toContainText(`send it to ${recruiterContact.email}`)
  await expect(prepared.getByRole('button', { name: 'Copy message' })).toBeVisible()
  if (browserName === 'chromium') {
    await prepared.getByRole('button', { name: 'Copy message' }).click()
    await expect(prepared.getByRole('button', { name: 'Copied' })).toBeVisible()
    const copied = await page.evaluate(() => navigator.clipboard.readText())
    expect(copied).toContain(`To: ${recruiterContact.email}`)
    expect(copied).toContain('We are hiring for a process improvement role.')
  }
  await expect(page.locator('.pc-contact-direct').getByRole('button', { name: 'Copy address' })).toBeVisible()
})

test('server delivery is wired: the owner’s site key, the email binding, and Turnstile only on the live site', async () => {
  const { contactDelivery } = await import('../src/content/recruiter')
  expect(contactDelivery.turnstileSiteKey).toMatch(/^0x4[A-Za-z0-9_-]{20,}$/)
  const config = await readFile('wrangler.jsonc', 'utf8')
  expect(config).toContain('"send_email": [{ "name": "CONTACT_EMAIL", "destination_address": "hello@sbelina.com" }]')
  const source = await readFile('src/design/FoundationPage.tsx', 'utf8')
  expect(source).toContain('if (!siteKey || !isLive()) return')
})
