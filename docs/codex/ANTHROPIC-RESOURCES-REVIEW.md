# Anthropic resources: what helps this project

Reviewed 29 November 2026, at the owner's request ("verify what context provides value to this project"). The seven
public repositories the owner shared were read at these commits; nothing from them was installed or run.

| Repository | Commit read |
|---|---|
| `anthropics/skills` | `e4bb5d9` (16 Nov 2026) |
| `anthropics/claude-plugins-official` | `0fbfda5` (25 Nov 2026) |
| `anthropics/knowledge-work-plugins` | shallow clone, 29 Nov 2026 |
| `anthropics/claude-quickstarts` | shallow clone, 29 Nov 2026 |
| `anthropics/prompt-eng-interactive-tutorial` | shallow clone, 29 Nov 2026 |
| `anthropics/launch-your-agent` | shallow clone, 29 Nov 2026 |
| `anthropics/claude-code` (the repository-graph poster) | image only; used as a visual reference for the intro |

Proposals below are not approved changes. Each names who decides. The owner asked for all of them to be built the same day, keeping the crawler block; what was built is recorded in [the 29 November owner review](NOV-29-OWNER-REVIEW.md).

## Worth acting on

### 1. Some AI crawlers are blocked on the live site (owner decides)

Source: `knowledge-work-plugins/small-business/skills/seo-ai-visibility` (crawler access is its first check).

Checked live on 29 November with requests that only *claim* each user agent. Cloudflare checks verified bots
separately, so real crawlers may be treated differently:

| User agent | Response |
|---|---|
| Browser, Googlebot | 200 |
| `Claude-SearchBot`, `Claude-User`, `OAI-SearchBot` | 200 |
| `ClaudeBot`, `GPTBot`, `PerplexityBot` | 403 |

The repository's `robots.txt` allows everything. The live file is Cloudflare's managed version, which adds
`Content-Signal: search=yes,ai-train=no,use=reference` and disallows Amazonbot and Applebot-Extended. The 403s
come from a Cloudflare setting, not from this code.

Blocking training crawlers matches `ai-train=no` and may be intended. But `PerplexityBot` builds Perplexity's
search index, so blocking it keeps the site out of Perplexity's answers. That is the owner's trade-off to make
in the Cloudflare dashboard (AI Crawl Control).

The site has no `/llms.txt` (404). It is a proposed convention whose effect on assistants is unproven. If wanted,
it should be generated at build time from the approved positioning and case titles, so it never drifts from the
pages.

### 2. Test pages on a reader who knows nothing (method; no owner approval needed to try)

Source: `skills/doc-coauthoring`, stage 3, "Reader Testing".

1. List the questions a hiring manager or client would bring to a case page or *Work with me*: what the problem
   was, what Sami did, what changed, how we know.
2. Give only the built page to a reviewer with no context and check which questions the page answers.

This tests the case grammar and *How I Know* directly. Under the development-experiment rules, an AI reader is a
simulation: report it that way, never as a human observation.

### 3. Say what an engagement does not include (owner decides the content)

Source: `knowledge-work-plugins/small-business/skills/proposal-builder`. It calls the "not included" section "the
most valuable part of the document" and says "never invent a rate".

*Work with me* already publishes no prices. A short scope boundary would match the site's evidence stance. For
example: what the practice does not do, such as implementation without diagnosis, or claims about results it did
not measure. The wording is the owner's to supply.

### 4. Keep `AGENTS.md` lean (owner decides; it is the owner's file)

Source: `claude-plugins-official/plugins/claude-md-management`.

The plugin advises concise, current instructions with commands and gotchas, not history. `AGENTS.md` is 16.4 KB
and loads into every session. Much of it is superseded history ("Earlier…", "supersedes…") mixed with rules that
still apply.

Proposal:
- Keep the current rules in `AGENTS.md`.
- Move dated decisions to a decisions log it links to.
- Add gotchas this branch learned the hard way:
  - Never rebuild `dist` while the full suite runs.
  - Layered CSS loses to unlayered CSS.
  - Production can be promoted from the Cloudflare dashboard, so check which version is live before you diagnose
    it.

The detailed editorial rules could also become an on-demand project skill (`skills/skill-creator`, the
brand-as-a-skill pattern in `skills/brand-guidelines`). That matches the progressive context loading the
development experiment already asks for.

### 5. Sharpen the Field Notes tagging prompt (small, private tool)

Source: `prompt-eng-interactive-tutorial`, chapters 4 (separating data from instructions) and 7 (examples).

`thoughts/lib.ts` `suggestionPrompt` already refuses instructions inside a note.

Three changes would make the suggested tags more consistent:
- Mark the note with XML-style tags instead of `"""`.
- Add two short examples.
- Pass the owner's existing tags so the model reuses them instead of coining near-duplicates.

The model is Llama 3.1 8B on Workers AI. The techniques transfer, but test them on real notes before relying on
them.

### 6. One more review pass before "ship it"

Source: `claude-plugins-official/plugins/pr-review-toolkit`, agent `silent-failure-hunter`.

It looks for swallowed errors and fallbacks that hide failure. Those risks matter most here in `worker/` (contact
form, analytics, deep-dive sign-in) and `thoughts/`. It can run as a read-only review. The session's
`/code-review` and `/security-review` cover the other two plugins reviewed earlier (`code-review`,
`security-guidance`).

## Already used

- `skills/frontend-design`: the earlier design pass (arrows, all-caps labels, scroll-in motion, the cream paper).
- `code-review` and `security-guidance`: their checks were run through the session's own review commands.

## Little or no value now

- **`claude-quickstarts`, `launch-your-agent`:** these build Claude API apps and managed agents. `AGENTS.md`
  rules out an AI runtime until the first publishing slice proves a need.
- **`skills/webapp-testing`:** the repository's Playwright suite already goes further.
- **`theme-factory`, `brand-guidelines` (as a look), `canvas-design`, `algorithmic-art`:** preset or Anthropic
  visual identities would conflict with the owner's Instrument palette and deck foundation.
- **`knowledge-work-plugins/design/accessibility-review`:** a WCAG 2.1 checklist that asks less than `AGENTS.md`.
  Its touch-target check is already covered: the suite holds navigation links, game controls and several buttons
  to 44 px.
- **`knowledge-work-plugins/marketing/seo-audit`:** overlaps the 29 November audit in `SEO-SEM-AUDIT.md`.
- **`discernment-nudge`, `academy-guide`:** these shape how Claude answers questions; they don't apply to the site.
