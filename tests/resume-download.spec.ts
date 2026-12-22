import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

const host = 'http://127.0.0.1:4175'
const file = 'Sami-Belina-Resume.pdf'
const href = '/resume/' + file

test('the field-only résumé downloads directly without scripts, a form or an account', async ({ browser, request }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } })
  try {
    await page.goto(host + '/resume/')
    const link = page.getByRole('link', { name: 'Download résumé (PDF)', exact: true })
    await expect(link).toBeInViewport()
    await expect(link).toHaveAttribute('href', href)
    await expect(link).toHaveAttribute('download', '')
    const download = page.waitForEvent('download')
    await link.press('Enter')
    const result = await download
    expect(result.suggestedFilename()).toBe(file)
    const bytes = await readFile('dist' + href)
    expect((await readFile(await result.path())).equals(bytes)).toBe(true)
    await expect(page).toHaveURL(host + '/resume/')
    await expect(page.locator('main')).not.toContainText(/full résumé|request my résumé|résumé by request/i)
    await expect(page.locator('main a[href^="mailto:"]')).toHaveCount(1)
    await expect(page.getByRole('link', { name: 'Use the employment form' })).toHaveAttribute('href', '/contact/?reason=employment')

    const response = await request.get(host + href)
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toMatch(/^application\/pdf\b/)
    expect(response.headers()['content-disposition']).toBe('attachment; filename="' + file + '"')
    expect(response.headers()['x-robots-tag']).toContain('noindex')
    const pdf = bytes.toString('latin1')
    expect(pdf.startsWith('%PDF-')).toBe(true)
    expect(pdf).toContain('/StructTreeRoot')
    expect(pdf).toContain('/Lang (en)')
    expect(pdf).not.toMatch(/\/(?:JavaScript|EmbeddedFiles|Launch)\b/)
    const targets = [...pdf.matchAll(/\/URI \(([^)]+)\)/g)].map(match => match[1])
    const proof = await page.locator('.pc-resume li a').evaluateAll(links => links.map(link => link.getAttribute('href')))
    for (const path of proof) expect(targets).toContain('https://producingcuriosity.com' + path)
    for (const target of targets) expect(target).toMatch(/^(?:https:\/\/producingcuriosity\.com\/|mailto:hello@sbelina\.com$)/)
  } finally { await page.close() }
})
