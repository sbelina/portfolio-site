# Patterns readers call out as AI-written: audit, 4 December 2026

**Owner request:** “Research, define, analyze, and determine what is being called out as AI to ensure the site does not hold these patterns in a way that discredits it.”

**Question:** Which patterns do readers, editors, and hiring managers now treat as signs of AI-written text or AI-built design, and does the built site carry them densely enough to cost it credibility with the people it is written for?

**Acceptance conditions (set before editing):** the patterns are defined from cited sources; the built pages are measured before and after; copy written by agents is revised where a pattern clusters; owner-authored and verbatim text is flagged for the owner rather than rewritten; protected signatures stay; a test keeps the measured density from creeping back.

Branch work on `claude/jolly-turing-noyo4q`. Nothing here is live until the owner merges.

## Sources and their limits

The research used web search. Direct fetches of Wikipedia, Pangram, Fast Company, arXiv, and the design blogs failed in this environment (the hosts are outside its network allowlist), so the findings below come from search-result summaries and secondary coverage. No primary page was read in full. Vendor figures are indicative only.

| Source | What it contributes | Caveat |
| --- | --- | --- |
| [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) (WikiProject AI Cleanup) and [TechCrunch’s coverage](https://techcrunch.com/2025/11/20/the-best-guide-to-spotting-ai-writing-comes-from-wikipedia/) | Negative parallelism (“It’s not X, it’s Y”), the rule of three, vocabulary grouped by model era, elegant variation, promotional and grandiose wording, and formatting habits. Says these outlast surface tells such as the em dash. | An advice page, not policy. It asks for a combination of signs and lists indicators that are unreliable on their own. |
| [Pangram: 9 Signs of AI Writing, Backed by Data](https://www.pangram.com/signs-of-ai-writing) | Relative frequency against human text: Markdown and AI phrases about 12×, em dashes about 10×, bullet lists about 9×, triads about 4×, “not just X but Y” about 3×. | One vendor’s dataset; Pangram says no single sign is conclusive. |
| [The Atlantic, via AI Weekly](https://aiweekly.co/alerts/atlantic-ais-its-not-x-its-y-tic-proves-hardest-to-shake); [TechCrunch on Barron’s](https://techcrunch.com/2026/04/20/ai-writing-its-not-just-this-its-that-barrons/); [Fortune](https://fortune.com/2026/04/24/ai-shareholder-letters-ceo-phrase-chatgpt/); [Fast Company](https://www.fastcompany.com/91469729/structure-sentence-dead-giveaway-that-ai-wrote-it) | Contrastive negation is now described as AI writing’s most persistent tell, and it has spread in corporate documents. | A detection company told Fortune it is no proof of AI use on its own. |
| [Kobak et al., Science Advances, 2025](https://arxiv.org/abs/2406.07016) | Excess-vocabulary method on over 15 million biomedical abstracts; “delves,” “showcasing,” and “underscores” rose far above expected rates. | Attributing word spikes to AI is an inference ([later critique](https://arxiv.org/html/2606.03165)). |
| [Interrogating Design Homogenization in Web Vibe Coding (arXiv, 2026)](https://arxiv.org/abs/2603.13036); [CodeMySpec](https://codemyspec.com/blog/vibe-coded-websites-look-the-same); [DEV: Tailwind indigo-500](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p); [Refero anti-slop reference](https://raw.githubusercontent.com/referodesign/refero_skill/f78b4eccf112d7a179b92afeafdd7e8684560ac2/references/anti-ai-slop.md) | The generated look: purple or indigo gradients, Inter, rounded cards with soft shadows, three-column feature grids, gradient text, glass panels, and emoji or sparkle icons. A 2026 second wave: cream background, high-contrast serif display, and terracotta accent. | Mostly blog and tool-builder commentary. The paper is the only academic source, read only at abstract level. |
| [TopResume](https://topresume.com/career-advice/ai-in-hiring-survey); [Resume Genius](https://resumegenius.com/blog/job-hunting/ai-impact-on-hiring-2026); [TechRadar on UK recruiters](https://techradar.com/pro/a-cv-used-to-be-a-candidates-account-of-themselves-increasingly-its-an-ais-account-of-what-a-recruiter-wants-to-read-report-finds-most-recruiters-dont-believe-anyone-is-actually-writing-their-cv-anymore); [Monster](https://hiring.monster.com/?p=97235) | Why it matters for this site: hiring managers report rejecting AI-generated application material and seeing AI-generated portfolio work; polish alone is losing credibility, and concrete evidence of work carries more weight. | Vendor-run, self-reported surveys; no peer-reviewed study of portfolios was found. |

Counter-evidence was kept in view: the em dash predates AI ([Stanford blog](https://cs.stanford.edu/people/brando9/2026/05/04/em-dash-not-an-ai-fingerprint.html)), and Wikipedia names formal prose, perfect grammar, and transition words as poor indicators. The working conclusion is that **density and clustering** read as generated. A single instance proves nothing.

## Definitions used in the measurement

| Pattern | Definition as measured |
| --- | --- |
| Contrastive negation | A comma followed by *not* (“Activity, not effect”), excluding “not only,” “not just,” and “not yet”; a sentence opening with *Not*; “not X but Y”; “It’s not X, it’s Y.” |
| Triad | A list of exactly three short items. Counted for context only: house style and ordinary English use many legitimate lists. |
| Em dash | U+2014 in visible text. |
| AI vocabulary | A broad list for the scan (about 80 words and phrases across model eras); the guard test uses only the strongest markers. |
| Inline-header list item | A list item that opens with a bolded run-in label. |
| Title-case heading | Four or more words with most content words capitalized. |
| Emoji or sparkle mark | Any pictograph or dingbat (U+2600–U+27BF, U+2B50, U+1F300–U+1FAFF) in visible text. |
| ≠ formula | The protected *Related. Not equivalent.* signature, counted for context. |

The scanner reads the visible text of every built page in `dist` (scripts, styles, templates, and SVG removed). It ran on 30 pages before and after the revision.

## Findings

| Measure (30 built pages, about 49,600 words) | Before | After |
| --- | --- | --- |
| Contrastive negation, all forms | 170 (3.43 per 1,000 words) | 61 (1.23 per 1,000 words) |
| of which “X, not Y” | 123 | 44 |
| of which sentences opening with *Not* | 43 | 14 |
| Emoji or sparkle marks | 28 (all on the claims case) | 0 |
| Em dashes | 53 (1.07 per 1,000 words) | 50 |
| Broad AI-vocabulary hits | 13 | 13 |
| Strongest AI-vocabulary markers (guard list) | 0 | 0 |
| ≠ formulas (protected) | 61 | 61 |

Per page, the employer-facing pages went from as many as 15 “X, not Y” contrasts each to at most one. The three that remain are each case’s own turn: claims (“when sufficiency was checked, not who had authority”), civic service (“followed the steps in front of them, not the offices that publish the answers”), and knowledge publishing (“A report matches spellings, not meanings”). Of the 44 that remain overall, 33 are in the synthetic Atlas of Inquiry under `/lab/atlas/` and seven in the synthetic Je ne sais qu’a illustrations.

**Main risk found: contrastive negation.** The evidence ethic produced dozens of boundary statements in the same shape: *Activity, not effect*; *Distribution, not use or effect*; *Sequence, not proof*. Each was honest. Stacked across a page, they produced the cadence now described as AI writing’s most persistent tell. On the claims case the pattern appeared 15 times.

**Second risk: the sparkle glyph.** The service blueprint and checkpoint marked changes with ✦ and failures with ⚠. The four-point sparkle is the icon generated products use for “AI feature,” and emoji are on every design-tell list.

**Low or absent:** em dashes (mostly page titles, empty table cells, quotation attribution, and owner text); grandiose vocabulary; “-ing” tail clauses (none); title-case headings (only verbatim essay titles); gradients, glass panels, gradient text, and Inter (none in the current edition’s design CSS, apart from hairline rules and game controls).

## What changed

- **Boundary statements became plain scope statements.** “Activity, not effect” now reads “Activity only”; “Distribution, not use or effect” reads “Counts distribution; use and effect were not observed”; FIG caveats state what the figure is (“the order of events, which does not establish cause”). Plain negation stays where it is the honest statement (“was not measured”). Changed in `content/release/cases.ts`, `content/release/cases-nov24.ts`, `content/candidates/claims-operations.ts` (its blueprint renders on the public claims page), and the agent-written copy in `src/design/FoundationPage.tsx`, `src/design/ConnectionsField.tsx`, `src/design/Interactions.tsx`, `src/content/technical-case.ts`, `src/content/about.ts`, `src/content/career.ts`, `src/BuildIndex.tsx`, `src/reading/MoveTheCheckpoint.tsx`, `src/reading/CaseVisuals.tsx`, `src/components/ExperimentNote.tsx`, `src/experiments/hidden-work/content.ts`, `src/experiments/atlas/AtlasProof.tsx`, and `src/design/lens-geometry.ts`.
- **Glyphs became drawn marks.** `src/reading/ServiceBlueprint.tsx` and `src/reading/reading.css` now draw a triangle for a failure point and a square for a change, each beside its written label, in the existing semantic colours. The checkpoint result uses the same marks. Checked in screenshots of the built claims page.
- **Abstract capability triads became concrete work.** The four agent-written category descriptions in `src/content/capabilities.ts` now say what the work is (“Finding where a process lets problems through, and moving the check to where it catches them”). The owner’s Business & Commercial Strategy line is unchanged.
- **One agent-written em dash** in the *Delivered ≠ verified* question became a comma.
- **Release:** `npm run release:prepare` regenerated `content/public-release.json` after the case-content edits.
- **Guard:** `tests/ai-patterns.spec.ts` checks the built employer-facing pages (home, About, Contact, Work with me, the technical case, Practice, Patterns, Writing, Work, and every case): no emoji or sparkle marks; at most two “X, not Y” contrasts on a page; none of the strongest vocabulary markers.

## What was kept, and why

- **Protected signatures:** *Related. Not equivalent.*, the ≠ formulas, *Test. Show. Enable.*, and *How I Know*. They are the owner’s deliberate distinctions; one deliberate contrast is a signature, while dozens of incidental ones read as a tic.
- **Each case’s own turn:** one contrast per case where the case’s finding is the contrast.
- **Owner-authored and verbatim text:** the homepage H1 and supporting statement, the About research philosophy and lead, the Work with me lists, the essay *Conjunction Conjecture*, and the writing excerpts. Talk titles and real names stay as they are.
- **The retired archive** (`src/App.tsx`, `src/data.ts`, and the components only it uses) is unchanged. An accidental edit to `src/components/ConnectionGraph.tsx` was reverted, and `src/components/InquiryMethod.tsx` was restored to its `2a947d6` bytes, which also undoes the Oxford-comma commit’s change there.
- **Structured status labels** (*Not measured*, *Unknown*) in evidence tables: these are data values, and they read as records.

## For the owner to decide

1. **Homepage ≠ density.** The homepage shows 15 ≠ formulas, five of them twice (once on the work cards as each case’s distinction, again in the Related field). Showing each once would halve the repetition. The work-card layer is defined by the 4 December directive, so this is yours to call.
2. **Supporting statement.** “Turning research, human understanding, and technological capabilities into better business decisions, innovations, and ways of working.” is two abstract triads in one sentence, the shape the research flags most. It is your wording; a concrete version would name one decision or one kind of work.
3. **Work with me lists** (“Shared problem definitions. A structured opportunity landscape. Strategic alternatives…”, “Actionable recommendations”) use consulting vocabulary that the scanner flags. Your text; unchanged.
4. **About lead em dash** (“…shaping outcomes—helping institutions…”). Your text; unchanged.
5. **Atlas disclaimers.** The synthetic Atlas repeats its boundary statements in the “X, not Y” shape 33 times, including one tag disclaimer printed six times in identical words. It is an approved experiment outside search with its own suite, so it was left as released. Showing the repeated disclaimer once and rephrasing the rest would be a bounded follow-up if you want it.
6. **Palette watch item.** The 2026 generated look is cream, a serif display face, and terracotta. This site uses grey paper (`--paper: #e6e4e0`), sans-serif headlines (Montserrat), and an ember accent (`--signal: #a3360e`), which sits near terracotta. Clear of the cluster today; worth keeping in mind if paper warms or a serif returns.

## Method, limits, and rollback

- Scanner: a Python script run on `dist` (kept in the session scratchpad); the guard test encodes its three most decisive checks.
- Automated pattern counts are proxies. They do not establish how any reader perceives the site; no reader test was run.
- Rollback: revert the commit that adds this record. The copy changes are text-only; the drawn marks are CSS on existing elements; `content/public-release.json` regenerates with `npm run release:prepare`.
