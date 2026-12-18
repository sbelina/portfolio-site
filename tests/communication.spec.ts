import { expect, test } from '@playwright/test'

const site = 'http://127.0.0.1:4175'

test('a case keeps Work current and speaks the comparison once', async ({ page }) => {
  await page.goto(site + '/investigations/')
  const civic = page.locator('.reading-card-links a[href*="civic-service"]')
  await expect(civic).toHaveCount(2)
  for (const link of await civic.all()) await expect(link).toHaveAccessibleName(/Participation is not access\./)
  await civic.first().press('Enter')
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Participation is not access.')
  await expect(page.locator('.public-navigation [aria-current]')).toHaveText('Work')
  await expect(page.locator('.reading-breadcrumbs [aria-current]')).toHaveText('Vote Huntsville')
  // The heading distinguishes participation from access. The diagram compares two perspectives.
  const labels = page.locator('.investigation-visual__labels')
  await expect(labels.locator('strong')).toHaveText(['Organized by office', 'Asked by step'])
  await expect(labels.locator('.pc-relation')).toHaveText('versus')
  await expect(labels).toMatchAriaSnapshot(`
    - strong: Organized by office
    - text: versus
    - strong: Asked by step
  `)
})

test('publication status and section survive without scripts', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false })
  try {
    await page.goto(site + '/writing/')
    await expect(page.locator('main')).not.toContainText('will be published here')
    await page.goto(site + '/writing/conjunction-conjecture/')
    await expect(page.locator('.public-navigation [aria-current]')).toHaveText('Notes')
    await page.goto(site + '/investigations/telematics/')
    await expect(page.locator(".study-scales")).toHaveCount(2)
    for (const view of await page.locator('.study-scales').all()) {
      await expect(view).toContainText('Unstable at this sample size.')
    }
  } finally { await page.close() }
})

test('changing layers retains visible subjects and tracing by keyboard restores context', async ({ page }) => {
  await page.goto(site + '/lab/')
  const field = page.locator('.pc-cfield')
  const picker = field.locator('select')
  await picker.selectOption('claims-operations')
  await field.locator('.pc-cfield-layers input').last().check()
  await expect(picker).toHaveValue('claims-operations')
  await field.locator('.pc-cfield-trace button').first().press('Enter')
  await expect(field.locator('h3')).toBeFocused()
  await field.getByRole('button', { name: 'Clear the trace' }).press('Enter')
  await expect(picker).toBeFocused()
  await expect(picker).toHaveValue('')
})
