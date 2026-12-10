# Evidence directive, 9 December 2026

**Status.** On 9 December the owner supplied an evidence-led strategy and implementation directive (dated 8 December, revision 2) and asked for it to be implemented in its sequence, with new investigations staged for review and nothing deployed before approval. The directive is a private handoff: it names employers, colleagues and specific job applications, so it is kept outside this repository. This record carries its public-safe decisions, what was implemented, and where the implementation deviates and why.

**Approving a direction verifies no claim.** Every account below is the owner's until its evidence record exists. The directive itself says its proposed title and hero copy are recommendations for owner review, and that unresolved conflicts are flagged, not resolved by choosing the stronger claim.

## Precedence

- The owner's decisions of 7, 8 and 9 December ([DEC-07](DEC-07-APPLIED-RESEARCH-AMENDMENT.md), [DEC-08](DEC-08-OWNER-DECISIONS.md)) stand where the directive proposes something different: identity, homepage H1 and lead, capability signals, and featured investigations. Its proposals are listed as open owner decisions below.
- Explicit owner corrections outrank wording derived from résumés and the evidence workbook. Where an earlier owner correction and the directive disagree, the conflict is recorded privately and the public text keeps the narrower claim.
- The anonymization rule of 7 December applies to everything here, including filenames, tests, commits and the staged drafts.

## Decisions and status

| ID | Problem | Implemented | Status |
| --- | --- | --- | --- |
| D01 | The public proposition reads narrower than the work | The homepage's two paths name both sides of the work: framing questions and turning findings and opportunities into options, and tracing recurring problems to their cause and putting changes in place. H1 and lead unchanged (owner decisions). | Partly; title and hero copy are open owner decisions |
| D02 | Relevant proof is hard to locate | Two curated paths, *Research & design strategy* (`#research-design-strategy`) and *Business process & transformation* (`#process-transformation`), on Work and linked from the homepage. Each reaches at least four cases in two link activations from home, as plain links. | Done |
| D03 | Earlier work is underrepresented | About's career history is dated, newest first, with assignments listed under the one employment they belong to; the 2017–2018 web role shows its three workstreams. Two new cases are staged privately. | Done; the cases await approval |
| D04 | Contribution and decision authority could be conflated | Corrections at the canonical sources (below), checked by `tests/dec09-evidence-directive.spec.ts`. | Done |
| D05 | Depth and trust must survive faster navigation | No route, deep dive, consent or access behavior changed. The case count stays nine. | Kept |
| D06 | Reader outcomes are unevaluated | Task-based tests T01–T08 added to the [reader evaluation protocol](READER-EVALUATION-PROTOCOL.md#task-based-round-for-the-professional-paths-9-december-2026-d06). None has been run. | Protocol only |

## What changed on the site

- **Paths** (`workPaths` in `src/content/capabilities.ts`): reading orders over the canonical cases, not a second classification. They duplicate no case body, list only published cases, and take a staged case only once it is approved. Research & design strategy: brand trust, enterprise AI, AI accessibility, telematics, Vote Huntsville. Business process & transformation: claims operations, operational automation, the administrators' binder, knowledge publishing.
- **Homepage:** a *Professional experience* link in the hero, to About's career history; the two paths after the selected investigations and before the practice areas.
- **About:** career history with month-level dates where the owner's account gives them; consumer-technology assignments grouped under one continuous employment, with no dates inferred after the last one; the 2017–2018 role described by function, its official title unconfirmed; the degree with its completion year.
- **Practice:** the three moves as six connected stages (contextual inquiry and framing; mixed-method research; opportunity synthesis and design; feasibility and viability; implementation and adoption; evaluation and learning), each linked to a case that shows it. It replaces the three-row outputs list.
- **Work page description:** the eight retired capabilities replaced by the two paths.

## Owner feedback, 9 December (on the preview)

The owner reviewed the preview and asked for four changes: “the intro got way toned back”, then “it was more swirling”; “the swirling cosmos would be great as a hero background”; “‘Evidence: my account’ appears to be on every case — remove it, it does nothing”; and “the homepage still feels way too long”, with a recommended order and six questions a portfolio answers.

- **Why the intro felt toned back.** Its sequence and code were unchanged since 28 November, and production matched the preview. Two things around it had changed. On 8 December it moved off the homepage, so its Dive no longer lands on the dark field that used to open the homepage. On 24 November the current edition had switched off the earlier rippling and echo effects.
- **The cosmos** (`src/design/Cosmos.tsx`): a deterministic field of points and faint links on three spiral arms, cut into four rings. Each ring turns at its own speed, the inner fastest (48 s to 168 s a turn), so the field swirls; on the homepage an ember point and its dashed orbit turn at the centre (16 s). It sits behind every step of the intro on the Observatory (replacing the scene's static dust) and behind the homepage hero, now a full-width observatory band. Decorative and `aria-hidden`; the resting state is the complete drawing; it turns only under `@supports (rotate: 1turn)` and `prefers-reduced-motion: no-preference`. Only whole layers rotate, so the browser composites the motion without redrawing. On desktop it fades out before the words; on phones it takes a short strip above them.
- **Evidence marker removed** from case pages, Work cards and the homepage cards. How each status is known stays in the case record (`status.evidence`), every case keeps its sourcing note, and no published status is projected, so nothing projected now reads as observed.
- **Homepage, in the owner's order:** (1) identity, value and contact over the cosmos; (2) selected investigations, the largest section, with the two paths after the four cases; (3) *Capabilities and deliverables*: each practice area with what it delivers, from the engagement record; (4) professional experience; (5) *Practice and independent inquiry*: Test. Show. Enable., Related. Not equivalent. and Writing and experiments as three folds; (6) next steps. Locked copy is unchanged. Measured at the build: 9,037 → 6,864 px at 375 wide, 6,381 → 4,667 px at 1440.

## Evidence corrections

- **Trust case:** Sami *helped design* the survey and designed its measurement split; the interview sequence and the co-built perception mapping stay Sami's contributions. The decision, method and response sections now agree. *Superseded 10 December 2026 by the owner's answer in the G3 revision:* Sami proposed the survey and co-designed it.
- **About, readiness:** the AI example follows the case (a lead and coach in the sprint, working with seven teams; the innovation team owned the program). The claims example names management's approval. The trust example credits the two leads and the research partner.
- **Storm workflow:** distribution across countries is attributed to Sami's account; the time estimate is labelled a retrospective estimate with no calculation available, and no longer appears in the career line.
- **Foresight program:** “a cohort of 12 … at a company of more than 66,000 employees”, never “one of 12 from 66,000”. *Superseded by the G3 revision of 10 December 2026, which the owner approves by merging ([DEC-10-G3-REVISION](DEC-10-G3-REVISION.md)):* the company's size is no longer published, because beside the employer's description it would nearly identify it. The line reads “a cohort of 12 in an enterprise strategic foresight program”.
- **Degree:** completed 2016; the start year is held until it has a source, so the first era reads 2012–2019.

## Deviations from the directive

1. **Identity.** The directive recommends an umbrella title that the owner retired from every material on 7 December. The 8 December identity stays. *Open owner decision.*
2. **Homepage H1 and lead.** The directive proposes “Understanding changes what becomes possible.” The owner set the H1 on 8 December and corrected it on 9 December, and kept the lead. The proposed sentence is already the H1 of Work with me. *Open owner decision.*
3. **Capability line.** The proposed line reintroduces *Innovation & Enablement*, a domain superseded on 7 December. The 7 December capability signals stay. *Open owner decision.*
4. **Featured cases.** The directive proposes three (trust, claims, enterprise AI). The owner chose four on 8 December. Enterprise AI is reachable from the homepage through the research path. *Open owner decision.*
5. **Evidence strip.** Not added. The homepage budget of 8 December removed the results strip; each figure stays on its case with its label and limits.
6. **New capability labels** (commercial enablement, delivery strategy). Deferred: each would be shown by one published case. To revisit once the web delivery case is approved.
7. **Enterprise AI team wording.** The directive's “led the largest team” was replaced by the owner on 23 November with “led two ideas with one combined team”. The owner's correction stays; the conflict is in the private queue.
8. **Timed form-entry figure.** Stays withheld under the 7 December rule until its documentation is recovered.
9. **Engagement copy.** Unchanged. Work with me already addresses new opportunities and persistent problems, in the owner's wording.
10. **Storm workflow on About.** Kept until the staged shipping case is approved; then About summarizes and links to it.

## Staged investigations (not public)

Two drafts in the canonical case schema, kept in `private/drafts/cases/staged-cases.ts` (gitignored, outside every public build input). Both are `editorialState: 'review'`, `visibility: 'restricted'`, with no evidence records; no sitemap, count, path or case graph includes them.

- *Aligning sales discovery with digital project delivery.* (2017–2018): client discovery with a sales manager, a delivery planning template and standards, and technical feasibility. Three figures, each labelled a reconstruction from memory.
- *Escalate the exception, not every delayed shipment.* (consumer technology): recurring delivery questions traced to one storm-hit carrier hub, and a conditional escalation path. One reconstructed decision flow; no escalation point, customer, order or system detail.

Local preview, never deployed: `PC_CANDIDATE_MODULE=private/drafts/cases/staged-cases.ts npm run build:candidate`, then `npm run preview:candidate`. The candidate build writes to `dist-candidate/` (noindex, marked unapproved) and refuses `dist`. Content and reconstructed figures can be approved separately.

## Subtraction ledger

| Added | Subtracted or replaced |
| --- | --- |
| Homepage: one section (two paths) and one hero link | Nothing on the homepage; the paths reuse the practice-area list's styling |
| Work: the two paths above the collection | The retired capabilities in the Work description |
| Practice: three more rows (six stages) | The three-row outputs list it replaces |
| About: assignments under each employment | Three separate consumer-technology rows merged into one; the estimate in the career line; the unconfirmed title |
| Homepage hero: the cosmos behind the words (owner, 9 December) | The intro scene's static dust and links, which the cosmos replaces |
| Homepage: a *Delivers* line for each practice area | Each area's description on the homepage (it stays on Work); the separate paths section, now three lines inside Selected investigations |
| Homepage: one fold for Related. Not equivalent. | The open field section; the compact “How I got here” quote band (its full version stays in Field Notes) |
| — | The “Evidence: …” marker on case pages, Work cards and homepage cards; case thumbnails on the homepage at phone width (they stay on Work and case pages) |

## Open owner decisions

- Identity, H1, lead, capability line and featured cases, as proposed by the directive or as they stand.
- Publication of each staged case, and separately of its reconstructed figures.
- The private evidence queue: official titles, dates, counts and original artifacts that are still missing.
- Approval to deploy, by merging.
