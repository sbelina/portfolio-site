/**
 * llms.txt (the proposed llmstxt.org convention): a plain-language map of the site for AI assistants that read
 * it on a visitor's behalf. It is generated from the same approved projection and page registry the pages use,
 * so it can never say more than the site does. Crawler access is a separate, owner-held Cloudflare setting
 * (training crawlers stay blocked: owner decision, 29 November 2026).
 */
import { foundationPages } from '../src/design/FoundationPage'
import { plainText } from '../src/content/emphasis'
import type { PublicProjection } from '../src/content/model'
import { differentiator } from '../src/content/about'
import { positioning, professionalIdentity, tagline } from '../src/content/recruiter'
import { homeDescription, siteOrigin } from './seo'

export function llmsText(projection: PublicProjection) {
  const page = (kind: keyof typeof foundationPages) => `- [${foundationPages[kind].title}](${siteOrigin}${foundationPages[kind].path}): ${foundationPages[kind].description}`
  return [
    `# Producing Curiosity: Sami Belina, ${professionalIdentity}`,
    '',
    `> ${homeDescription}`,
    '',
    `${positioning.central} ${tagline} ${differentiator.lead} ${differentiator.turn} The practice is Test. Show. Enable.`,
    '',
    'Each case study separates what was measured from what was estimated, names Sami’s own part and the work of others, and states its limits. Employers are not named.',
    '',
    '## Case studies',
    '',
    ...projection.entries.map(entry => `- [${plainText(entry.title)}](${siteOrigin}${entry.path}): ${plainText(entry.summary)}`),
    '',
    '## About and working together',
    '',
    page('about'), page('work'), page('contact'),
    '',
    '## Practice and writing',
    '',
    page('practice'), page('patterns'), page('writing'), page('conjunction'),
    '',
  ].join('\n')
}
