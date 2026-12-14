# Working on Producing Curiosity

Producing Curiosity is Sami Belina's applied human systems research and strategy portfolio and field journal. **Test → Show → Enable** is the professional practice; **Related. Not equivalent.** is the intellectual signature; **How I Know** is the evidence commitment. Help visitors understand the questions, evidence, decisions, contributions, and limits behind the work.

## Start here

Read [the Codex context index](docs/codex/README.md), then the documents relevant to the requested task. For page architecture or content editing, read the full [IA and backend brief](docs/codex/IA-AND-BACKEND-BRIEF.md), [product context](docs/codex/PRODUCT-CONTEXT.md), and [implementation plan](docs/codex/IMPLEMENTATION-PLAN.md).

The owner adopted the new [design-system blueprint](docs/design-system/BLUEPRINT.md) on 6 November 2026. Read its [adoption and implementation record](docs/design-system/ADOPTION.md), [architecture](docs/design-system/DESIGN_SYSTEM_ARCHITECTURE.md), and relevant [content](docs/design-system/CONTENT_CONTRACT.md) or [interaction contracts](docs/design-system/INTERACTION_CONTRACTS.md). The new presentation replaces the previous edition; keep the historical archive immutable. Existing evidence, authentication, stable IDs/revisions, accessibility and publication safeguards remain in force. The incoming illustrative schema does not replace the implemented model.

Distinguish implemented behavior from proposals. This documentation package does not install routing, a CMS, a database, or a new publishing workflow. The current user task determines which implementation phase is authorized. A later explicit request to implement a phase authorizes its necessary reversible development and testing; do not ask again for every routine step.

## Work carefully and keep moving

- Inspect the actual branch, git status, applicable nested instructions, dependencies, CI, and deployment configuration. Preserve unrelated changes. Work in a feature branch and make reviewable changes. Do not push to main, merge, deploy to production, change DNS, or purchase services unless authorized.
- Read `DEPLOY.md`, `docs/AUDIT.md`, and `docs/RELEASE.md` before deployment work. Audit findings are dated observations, not proof of current production behavior. Recheck relevant live behavior before diagnosing it.
- Preserve existing features and content. Reconcile a separately supplied Emergent version before replacing its functionality. If that source is unavailable, record the specific parity gap and continue independent work in isolation.
- Prefer the existing React/TypeScript/Vite and Worker stack. No unrelated framework rewrite, graph database, vector database, AI runtime, or custom CMS before the first publishing slice proves a need.
- Follow the explicit current user request over older proposal language. Make ordinary implementation choices, document material tradeoffs, and ask only when missing information blocks dependent work.

## Editorial integrity

- Separate facts, observations, interpretations, recommendations, implemented changes, and measured outcomes. Preserve authorship and contribution credit. Never invent sources, metrics, causal claims, or results.
- Prototype copy and existing data are not blanket publication approval. See [evidence rules](docs/codex/EVIDENCE-RULES.md). AI suggestions remain proposals until owner review; do not let an assistant approve its own relationships or publication.
- Keep source material and portable content independent of presentation. Use immutable IDs, editable slugs with aliases, explicit typed relationships, runtime validation, and versioned content.
- Keep draft readiness separate from what is actually deployed. Editing live material creates a draft while the selected approved version remains live.

## Design foundation — 22 November 2026

The owner's portfolio deck is the base of the design system: [deck foundation](docs/design-system/DECK-FOUNDATION.md). Start every page, component and visual from it: one accent word per headline marking the turn; the case grammar (the label, what the evidence showed, my role, what changed, trade-off, next question); `FIG · TYPE · caveat` labels; the Beneath/Field/Signal surfaces; and its imagery vocabulary. Evidence rules still govern claims; the deck's 18% → 7.6% arrow and slide dates are not reproduced.

## Website directive v2.1 — 9 December 2026

The owner adopted the [Unified Website Directive v2.1](docs/codex/PC-WD-02-WEBSITE-DIRECTIVE.md) (PC-WD-02; public copy, original private) as the single active creative, design, content-structure and technical restructuring directive. It replaces the earlier creative directions (v0.1–v2.0, the geometry and brand addendum, the live-to-goal bridge, the content-design grammar, PC-BA-01 and PC-EC-01): they are archived privately with a superseded marker and no longer govern. It does not replace this file, the owner decisions below, the evidence and release rules or the design-system documents; where it meets a still-binding owner decision, the owner decision wins until the owner changes it. Work follows its gates G0–G5 and acceptance criteria V01–V19. The homepage section order and its nominal space shares (15/31/21/15/14/4%) are editorial priorities to measure at 1440px and 375px and explain, never met by truncating copy or adding space (§7.0). Reconciliation, ledgers, decision register and gate status: [DEC-09-WEBSITE-DIRECTIVE-V21.md](docs/codex/DEC-09-WEBSITE-DIRECTIVE-V21.md).

## Master directive PC-WD-04 — 13 December 2026

The owner supplied PC-WD-04 (dated 12 December) as the master directive for the successor to PR #54. It is private: keep it out of this repository and never use it as publication copy.

What it governs: the homepage H1, the living spiral, the Explore landing with a Read site control, motion, the six lenses and weather. Work runs through its gates C0–C10, with owner checkpoints at C3 (specimens) and C9 (integrated evaluation). Where those subjects meet v2.1 or earlier homepage copy, PC-WD-04 wins; it also replaces the Threshold.

What it does not supersede:

- the evidence, privacy and release rules;
- content identity, approved claims and canonical routes;
- accessibility;
- the typefaces and the semantic colours;
- the intro contract;
- the rule that the owner merges.

Gate ledger, acceptance status and reconciliation: [DEC-13-LIVING-SPIRAL.md](docs/codex/DEC-13-LIVING-SPIRAL.md). Owner, 14 December: "the spiral organizes the experience of inquiry, while the content architecture preserves the identities and relationships of everything available to investigate." The spiral's height expresses the development of understanding, not rank, chronology or membership: never classify a site section into one zone, and keep a destination's place in a figure (for navigation) apart from its stated relationships ([rulings](docs/codex/DEC-14-EDITORIAL-DECISIONS.md#the-owners-rulings-of-14-december-on-c3-and-the-assumptions)).

## Authorship and expressive integrity — 13 December 2026

The owner adopted a research addendum to PC-WD-04 on authorship and expressive integrity. It is private like the master, and stays out of this repository. Its requirements are part of gates C0–C10 rather than a separate roadmap. The objective, in the owner's words: "to preserve and develop my intellectual, linguistic, aesthetic and creative identity throughout Producing Curiosity."

- **Report four criteria separately at every gate:** computational integrity, epistemic integrity, expressive integrity and accessibility. Passing checks establish technical stability only. Expressive integrity is the owner's judgment; an agent's review is evidence for it, never approval.
- **Review for seven dimensions (EI1–EI7):** linguistic uniformity, rhetorical formula, semantic generality, weak authorial presence, structural homogeneity, representational superficiality and unclear provenance. Record observations and a disposition (strong, revise, unreviewed, not applicable), never a score.
- **Never optimize against AI detectors.** Don't use banned-word lists or punctuation rules, and don't manufacture anecdotes, uncertainty, mistakes or awkwardness to seem human. Plain or accessible language is never treated as artificial.
- **Use the owner's own statements, observations, questions, references and decisions as primary material,** and keep approved wording exact unless the owner revises it. Owner, 14 December: "Previous approval establishes provenance and protects against unauthorized revision; it does not make every approved expression permanently immutable." Don't publish private reflections because they inform the design.
- **Record provenance in the owner's categories:** owner-authored, owner-approved, collaborative, factual record, or generated proposal. Owner, 14 December: "Unrecorded provenance describes a limitation of documentation. It is not an authorship category or judgment of validity." Where no record says who wrote something, say so, and keep any assigned origin provisional. "Represent authorship, factual support, editorial approval, release approval and implementation status independently": a merge approves publication, not authorship.
- **Let different kinds of work keep different forms** within one functional design system and one evidence contract.
- **Give every visual and computational element an inspectable construction intention.** Label art as art, and keep artistic, mathematical, schematic, observed and hypothetical representations distinct.
- **Keep attribution truthful,** with AI assistance disclosed. Never claim sole human authorship.

Record, research sources (and what could be verified), the interaction review and the construction register: [DEC-13-EXPRESSIVE-INTEGRITY.md](docs/codex/DEC-13-EXPRESSIVE-INTEGRITY.md). The C1 ledger is `docs/codex/editorial-ledger.json`; `tests/editorial-ledger.spec.ts` keeps each excerpt traceable to its source and protects approved language against unauthorized change; reviewers may propose clearly identified alternatives to the owner's words, and every proposal waits for the owner's decision (owner, 14 December). The significant decisions, by gate: [DEC-14-EDITORIAL-DECISIONS.md](docs/codex/DEC-14-EDITORIAL-DECISIONS.md).

## Interface and accessibility

- Visual system (owner decision, 23 November): plain CSS, no Tailwind. New CSS goes in the cascade layers declared in `src/design/system.css` and uses its tokens (`--space-*`, `--step-*`, `--signal-1…12`, `--elevation-*`). Motion lives in `src/design/motion.css`: it moves, never fades text; runs only under `@supports` and `prefers-reduced-motion: no-preference`; and starts from a complete resting state. The homepage figure is the living field (owner's PC-EX-01 candidate, integrated 13 December; [DEC-13](docs/codex/DEC-13-LIVING-FIELD.md)): a canvas that moves only under `prefers-reduced-motion: no-preference`, while visible and on screen, can be paused, steps down or pauses on slow devices (the frame budget), and leaves the still and its links in place without JavaScript or when it fails; its text is never masked, and every page opens complete (`src/design/LivingField.tsx`, `src/construction/living-field.ts`). The Threshold entrance is retired. Construction studies for the field (swept families, curated paths, three domains) are specimens on the noindex `/system/field-studies/`, not homepage figures ([record](docs/codex/DEC-13-FIELD-STUDIES.md)). Owner decision, 13 December: they are complementary parts of one living environment, synthesized as the living spiral on the noindex `/system/living-spiral/` ([record](docs/codex/DEC-13-LIVING-SPIRAL.md)); the homepage, including its 8 December H1, changes only when the owner approves a landing built from it. Reusable interactions are in `src/design/Interactions.tsx`. `tests/interactions.spec.ts` fails on dead CSS. Verbal stress in copy: `==turn==` (orange, bold), `**finding**` (bold), `*label*` (italics); underlines only for links (see the deck foundation).

- Typefaces (owner choice, 28 November 2026): **Spline Sans** for body text, navigation and labels (`--font-main`) and **Montserrat** for headlines (`--font-second`). Both are SIL Open Font License families, self-hosted through Fontsource, with licences in `public/licenses/`. Spline Sans has no italic, so `*label*` italics are synthesized. Author (Fontshare, ITF Free Font License) was considered for headlines; its licence restricts redistributing the files, so do not commit Author files to this public repository. No system monospace in the design or reading CSS.
- Colour (owner choice, 28 November 2026): the **Instrument** palette, measured from the owner's inspiration set: graphite stage, one ember (orange) line for the turn, steel-cyan for measurement, grey paper (not cream) for reading. `src/design/tokens.css` is the only place a current-edition colour is written; `src/legacy-tokens.css` holds the retired edition's palette once; scripts read colours through `scripts/palette.ts`; files that cannot read CSS variables (manifest, meta theme-color, Worker pages, SVGs, the field-notes Worker) mirror the tokens. `tests/palette.spec.ts` fails on colour literals, literal `var()` fallbacks, off-token fonts or corners (`--radius`), mirror drift and contrast below 4.5:1 (text) or 3:1 (marks) on every surface.
- Use the adopted scientific/editorial direction for the current edition. Keep semantic violet/unresolved, coral/friction, teal/learning distinct from orange emphasis; recalculate contrast for each surface and pair color with labels or shape. Final asterisk artwork is owner-supplied and pending; a typographic asterisk is a temporary placeholder, not a finalized logo. Candidate fonts require verified files/licenses before use.
- Owner decision, 8 December: the intro is **a piece of the Observatory, not an opener**. It lives on `/lab/` as “How does one produce curiosity?”, starts only when a visitor chooses **Start the sequence**, and stores nothing; every page, the homepage first, opens on its own content. Owner correction, 9 November, still governs the piece: one deliberate activation per authored step, then a separate **Dive in** activation: three steps plus Dive, four total. Waiting, key repeat, compatibility clicks or generic background input must not trigger Dive. Keep skip, starting again, a text version that reads without JavaScript, reduced motion and error recovery; closing the piece returns focus to its start control. Owner request, 28 November: an optional **Back a step** undoes one step at a time; it is never required, never counts as a step and disappears once the dive starts. Optional nested context never adds mandatory intro actions. See `docs/INTRO-STATES.md`. The retired archive (now private) retains its historical three-action/automatic-dive behavior; do not rewrite its bytes.
- Use links for navigation and buttons for actions. Support direct loads, refresh, modified clicks, meaningful focus, Back scroll restoration, and useful reading without graph interaction.
- Give important graph relationships equivalent text navigation. Do not turn directed relationships into undirected claims. Test keyboard use, screen-reader behavior, zoom/reflow, and reduced motion; report manual and automated checks separately. Automated checks alone do not establish WCAG conformance.

## Publication boundaries

- Keep restricted drafts and originals in private storage. Public output contains only selected approved content and rights-cleared derivatives. Do not commit private case evidence, credentials, or sensitive employer material to this public repository, PRs, logs, screenshots, or bundles.
- Do not place repository-write tokens or service secrets in browser code or Vite public environment variables. Preview pages and their assets require real authorization; hidden links and noindex do not provide privacy.
- A publishing workflow must bind owner approval to exact content/application revisions and assets. Validate the public projection, serialize deployment, and keep the prior healthy release on failure. Content fields and workflow payload assertions are not authorization.

## Development experiment

Follow [the development experiment](docs/codex/DEVELOPMENT-EXPERIMENT.md) when testing new methods. Define the question and acceptance conditions before building; load relevant context progressively; preserve correction provenance; distinguish human observations from simulations and automated checks. Record actual results and limitations. Update the shared footer experiment statement when verified capabilities change.

Apply [Systems Inquiry Orchestrator v2](docs/codex/SYSTEMS-INQUIRY.md) as additive inquiry guidance: **Notice → Frame → Model → Test → Interrogate → Revise**. Investigate both the system producing behavior and the frames producing its explanation. Ask **“What way of looking at this makes it appear true?”** of the subject matter and of your own development decisions. The loop is a reasoning and review method, not compulsory interface steps. The charter adds no feature, content, or release authorization; existing architecture, evidence, accessibility, and publication rules continue to govern. Start new frame/model work with [the capability assessment](docs/codex/SYSTEMS-INQUIRY-ASSESSMENT.md).

## Verification and reporting

Use the repository-pinned Node version and lockfile. For runtime changes, the current checks are `npm ci`, `npm run build`, `npm run check:deploy`, and `npm test`; inspect the current scripts and CI before running. Install required Playwright browsers using the repository's documented procedure. Never disable TLS or dependency integrity checks to make installation pass.

For documentation-only changes, validate paths, internal links, fences, factual claims, and scope; a full application test run is unnecessary unless the edit affects execution. Add focused tests for meaningful changed behavior. Inspect production artifacts, not only the dev server. State exactly what ran, what passed, what remains unverified, and how to roll back material changes.

### Known pitfalls

- Never rebuild `dist` while the full Playwright suite runs: the tests read `dist` and the Worker preview serves it. Playwright also loads spec files once at the start, so edits made during a run don't apply, even though failure snippets show the new source.
- A rule inside a cascade layer loses to any unlayered rule, whatever its specificity. Override within the same layer, or with a same-specificity rule placed later.
- After any change to case content, run `npm run release:prepare`; the owner approves the release by merging.
- The intro piece on `/lab/` is a fixed overlay; while it is open the page beneath is inert. Browser tests open it with **Start the sequence** (see `tests/current-intro.spec.ts`); no page opens it on arrival.
- Production can be promoted from the Cloudflare dashboard, and Workers Builds on a branch uploads only a preview version. Check which version is live before diagnosing production.
- The Field Notes Worker (`thoughts/`) deploys separately and has its own suite: `npm run test:thoughts`.
- Staged drafts live in `private/` (gitignored). Preview them locally with `PC_CANDIDATE_MODULE=<path to the module> npm run build:candidate`, then `npm run preview:candidate`; the candidate build writes `dist-candidate/` only. Never import a staged module from `src/`, `content/` or a test.

## Current owner positioning

Superseded headlines and earlier positioning are kept in the [decisions log](docs/codex/DECISIONS-LOG.md); they no longer govern.

Evidence directive, 9 December 2026 ([record](docs/codex/DEC-09-EVIDENCE-DIRECTIVE.md); the directive itself is private). Work offers two curated paths, *Research & design strategy* and *Business process & transformation* (`workPaths` in `src/content/capabilities.ts`): reading orders over the canonical cases, never a second classification or content store. About's career history groups assignments under the employment they belong to. Two new cases are staged privately and stay out of every public build until the owner approves them. The directive's identity, H1, capability line and featured cases are open owner decisions; the 8 December decisions below still govern. Owner feedback on the preview, same day: the homepage follows the owner's order (identity, value and contact; selected work with the paths; capabilities and deliverables; professional experience; the practice and independent inquiry, folded; next steps); the hero is an observatory band over the living field, which replaced the Threshold figure on 13 December (`src/design/LivingField.tsx`; architecture in [CONSTRUCTION.md](docs/design-system/CONSTRUCTION.md)), and the swirling cosmos (`src/design/Cosmos.tsx`) sits behind the intro; no page prints an “Evidence: …” marker.

Owner decisions, 8 December 2026, on directive PC-2026-12-08 rev B ([decisions](docs/codex/DEC-08-OWNER-DECISIONS.md); [directive, public copy](docs/codex/PC-2026-12-08-RECRUITMENT-DIRECTIVE.md)). They govern where the 7 December amendment below conflicts. Approving them verifies no claim.

- **Identity:** *Human-Centered Research & Evaluation Specialist*, a title recruiters and hiring managers use; it replaces *Applied Research & Systems Strategist*. **Line under it:** “Increasing understanding, effectiveness, and adaptability in complex systems.”
- **Homepage H1:** “I help organizations catch problems early and fix the real cause.” (Owner correction, 9 December: “Conditions before blame:” is removed; don't reintroduce it.) *early* is the orange turn, in normal case. **Under it:** “Shown in four investigations: claims operations, brand trust, civic participation, and AI accessibility.” The homepage lead stays as it is.
- **Principles:** the locked foundational principle, “Before questioning people's decisions, investigate the conditions under which they're made.”, is primary and opens Practice's philosophical section. “I investigate what else is possible through understanding what already exists.” is the guiding principle on About, with the owner's practice and purpose sentences (verbatim in the record).
- **Intro:** a piece of the Observatory, not an opener (see Interface and accessibility).
- **AI accessibility term:** “human in the lead” in the descriptor and the body. The case explains how it differs from “human-in-the-loop” and links to an in-depth piece, which Claude drafts and the owner approves before it publishes.
- **Résumé:** by request through Contact; the public résumé link stays disabled.
- **Sequence** (directive §10): governance → 2a evidence corrections → 2b professional presentation → discovery → deliverables → integrated validation, each based on the previous merged state. Every presentation PR carries a subtraction ledger (§3.3). **The owner merges each one; never merge on the owner's behalf.**

Owner amendment, 7 December 2026 (PC-2026-12-07; full record in [DEC-07-APPLIED-RESEARCH-AMENDMENT.md](docs/codex/DEC-07-APPLIED-RESEARCH-AMENDMENT.md)). It governs where earlier positioning conflicts, including the unreleased 4 December positioning. Approval of its direction is not verification of its claims. Its identity, H1 and pull-request sequence are replaced by the 8 December decisions above; the rest stands.

- **Supporting value proposition:** “I study how people, technology, information, and institutional practices interact—translating evidence into better decisions, effective interventions, and new possibilities.” Not the homepage lead: the owner kept the current lead on 8 December.
- **Capability signals** (a summary, not navigation or filters): Applied Research · Program & Process Evaluation · Technology Assessment · Organizational Effectiveness.
- **Five practice areas** in one registry, replacing the eight capabilities: Process & Program Evaluation; Technology & Resource Assessment; Human Behavior & Measurement; Information & Knowledge Systems; Organizational & Community Capacity. Earlier `?capability=` links keep resolving. About keeps no second capability list. Migration: [capability review](docs/codex/CAPABILITY-REVIEW.md#five-practice-areas-7-december-2026).
- **Featured investigations** (directive §5, superseding the civic-first order; heading “Selected investigations”): Claims operations, Vote Huntsville, Brand-trust research, and AI accessibility, as an unordered list, in that editorial order; no ranking is implied. The hero's evidence link goes to the Work collection. Test. Show. Enable. names Claims explicitly. Slugs and routes never change. A ≠ comparison title (“Participation ≠ access.”) is an approved title pattern; ≠ is not a verb.
- **Organizational-benefit statement** (the 23 November H1, now in the engagement narrative): “I help organizations avoid costly solutions to misunderstood problems.”
- **Privacy:** employers and vendors stay unnamed. Use “national shipping carrier”, “community garden partner”, and “usage-based insurance program”; the names they replace never enter this repository. Avoid combinations of details that identify an employer's office location. Vote Huntsville stays named. Evidence corrections for Vote Huntsville and the new investigations are in [EVIDENCE-RULES.md](docs/codex/EVIDENCE-RULES.md#owner-amendment--7-december-2026).
- **Principle:** the domain changes; the investigative practice remains. Build around the demonstrated practice, not the most recent job description.
- **One record, many representations** (owner, 7 December; [§15](docs/codex/DEC-07-APPLIED-RESEARCH-AMENDMENT.md#15-one-record-many-representations-owner-7-december)): the private evidence registry, kept outside this repository, is the single source of factual truth; the site, résumés, LinkedIn, work samples, and interview preparation represent it. Wording names Sami's actual part (originated, designed, facilitated, implemented, maintained, approved) and never weakens it by default. *Human-Centered Research & Evaluation Specialist* (8 December) is the one identity; résumé variants are capability groupings. Unverified claims stay private as evidence questions. The public résumé link stays disabled.
- Collective agency remains a guiding purpose, not a headline or a demonstrated outcome.

Still current from 23 November: the public archive stays retired (old `/builds/*` addresses answer 410; private copy in KV), case versions publish through the trusted release loader (`scripts/release.ts`; the owner approves by merging), and the full Pushkin geometry lives in Field Notes (`/writing/`). See [the consolidation record](docs/codex/NOV-23-CONSOLIDATION.md).

Owner positioning, 25 November (published on About in `src/content/about.ts`; still current there):
- **Research philosophy:** “My work begins where existing explanations become insufficient. I investigate what prevailing assumptions, measurements, and systems may obscure, translating evidence into opportunities for more effective decisions, organizational change, and human flourishing.”
- **What I investigate:** the relationships between organizational assumptions, information, human behavior, and operating conditions. **What I change:** how institutions interpret evidence, define problems, make decisions, and design their systems. **What institutions gain:** more accurate understanding, greater operational effectiveness, reduced organizational and human costs, and stronger capacity to adapt. The broader portfolio narrative should establish all three.
- **Core differentiator** (filler removed at the owner's request): “I research people within systems, and I investigate and redesign the systems through which institutions understand people, interpret evidence, and act.”

Owner decisions, 29 November: *Work with me* publishes no prices and recommends reaching out instead. AI training crawlers (`ClaudeBot`, `GPTBot`, `PerplexityBot`) stay blocked at Cloudflare. See [the 29 November owner review](docs/codex/NOV-29-OWNER-REVIEW.md).

Use **Sami Belina**. The single professional practice is **Test. Show. Enable.** This supersedes earlier public triads and presentation. Lead with **“I investigate situations where outcomes are visible, but the explanations behind them remain unclear.”** Return useful knowledge to affected people, communities and decision-makers. Keep the separate Systems Inquiry reasoning loop; neither it nor the three professional moves is an interaction gate. Latest evidence corrections in EVIDENCE-RULES.md govern older shorthand. Design adoption is not publication approval for case manuscripts, metrics, assets or inferred relationships.

## Bounded specialist collaboration

Use independent read-only specialists for architecture, evidence and interaction audits before substantial design work; the parent integrates. [Agent orchestration](docs/design-system/AGENT_ORCHESTRATION.md) and `.codex/agents/` define bounded roles. Preserve existing writing-review records, six-pass workflow and private studio. Assign one owner per edit surface. Role restrictions are instructions, not sandbox enforcement; validate client configuration before claiming registered agents or concurrency controls work. Agent review is not authenticated owner approval or deployment authorization.

Current owner authorization, 16 November: “I approve both builds” covers the existing synthetic Atlas and [bounded Je ne sais qu’a illustration](docs/codex/NOV-16-INQUIRY-RELEASE.md). Release only the allowlisted illustration, never the broader fixture/private corpus. Real seeds/cases, hosted authoring and unimplemented Atlas visual/SWIFT additions retain separate boundaries.
