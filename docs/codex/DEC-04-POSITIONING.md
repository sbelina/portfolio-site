# Positioning, 4 December 2026: implementation record

The owner's *Master Development Directive* repositions Producing Curiosity as the portfolio of a **Business & Technology Strategist** whose expertise is making it easier for people and technology to improve each other's work. This records what was built on branch `claude/jolly-turing-noyo4q`, what was proposed but not built, and what needs the owner. Nothing here is deployed until the owner approves the merge.

## Executive summary

- **One positioning system** (`positioning` in `src/content/recruiter.ts`) now feeds the homepage, About, page titles, descriptions, structured data, `llms.txt` and the social image. The employment-facing identity is *Business & Technology Strategist*; *Applied Research & Systems Strategist* remains the name of the broader practice.
- **The homepage** opens with “I make it easier for people and technology to improve each other’s work.”, then:
  - the supporting statement and the two domains;
  - three actions: *Explore my work*, *Request my résumé*, and *Career history*;
  - six selected pieces of work in three layers;
  - six classified figures under *Evidence of my work*;
  - the five categories;
  - the existing practice and inquiry sections;
  - an employment-first invitation.
- **Evidence stays governed.** Every figure shown is already approved; two figures in the directive are held back (below).
- **A technical case**, *Building technology that expands human inquiry* (`/building-producing-curiosity/`), documents the site as technology work, written from the repository.

## Repository changes

| Area | Files |
|---|---|
| Positioning | `src/content/recruiter.ts` (positioning system, headline segments, contact pathways), `scripts/seo.ts`, `scripts/llms.ts`, `public/social-preview.svg` and `.png` |
| Homepage | `src/BuildIndex.tsx`, new `src/design/EvidenceOfWork.tsx`, `src/design/foundation.css`, `src/design/field.css` |
| Work | `src/content/primary-evidence.ts` (`caseFraming`, `selectedSlugs`, `evidenceOfWork`), `src/content/capabilities.ts` (five categories, aliases), `src/reading/ReadingPage.tsx` (alias resolution) |
| About, Work with me | `src/content/about.ts` (`contributionAreas`), `src/content/career.ts` (what each role added; employment-first ask), `src/content/engagement.ts` (`accomplishTogether`), `src/design/FoundationPage.tsx` |
| Technical case | new `src/content/technical-case.ts`; page and Experiments link in `src/design/FoundationPage.tsx` |
| Tests | new `tests/positioning-dec04.spec.ts`; expectations updated in 13 existing specs to the new positioning |
| Records | `AGENTS.md`, `docs/codex/DECISIONS-LOG.md`, `docs/codex/CAPABILITY-REVIEW.md`, `docs/design-system/DECK-FOUNDATION.md` |

**Architectural decisions:**
- **Changed in place.** Existing data and components were extended (`InvestigationSummary`, the selected-work list, the capability registry, the career table), not duplicated.
- **The case release is unchanged:** framing is editorial metadata beside each case, and every case keeps its canonical title.
- **No new dependencies.**

## Page by page

| Page | Before | Now |
|---|---|---|
| Home | Applied Research & Systems Strategist; “avoid costly solutions to misunderstood problems”; three operational cases | Business & Technology Strategist; the reciprocal headline; six balanced pieces of work in three layers; *Evidence of my work*; employment-first close |
| Case index | Eight capabilities | Five categories, multi-membership; earlier filter links still resolve |
| About | “What I’m ready to lead” | The author's central statement opens the page; *Where I can contribute* (four areas, each linked to cases); a *What it added* column across the career history, including the independent practice |
| Work with me | Consulting-first | Opens with *What we could accomplish together*; the contribution areas; then the independent-engagement material; *Discuss a role* is the first action |
| Contact | Five reasons | Adds *Technology collaboration*; employment stays first |
| Technical case | (none) | New, indexed, linked from the homepage, About and Experiments |

## Project inventory

| Case | Capability label | Plain headline | Distinction | Categories |
|---|---|---|---|---|
| Customer trust research | Research & brand strategy | Understand what influences customer trust. | Agreement ≠ Trust influence | Research; Strategy |
| Enterprise AI innovation | AI opportunity assessment | Find the shared opportunities in competing AI proposals. | 38 proposals ≠ 8 challenge areas | Strategy; Technology; Research |
| Knowledge publishing | Commercial enablement & information governance | Equip different sales partners for different needs. | Same quarter ≠ Same tag | Strategy; Knowledge; Research |
| Claims operations | Operational decision criteria | Find documentation problems before releasing payment. | Delivered ≠ Verified | Performance; Knowledge |
| AI accessibility evaluation | AI evaluation | Discover what automated accessibility checks miss. | Checks passed ≠ Question settled | Technology; Research |
| Telematics research | Product research & evaluation | Understand what usability can and cannot explain about the customer experience. | A usable app ≠ A recommended program | Research; Strategy; Technology |
| Operational automation | Workflow automation | Enter recurring information once instead of repeatedly. | Typed by hand ≠ Typed once | Performance; Technology |
| Administrative knowledge architecture | Knowledge management | Give employees a dependable place to learn how work gets done. | Scattered sources ≠ One place to look | Knowledge; Performance |
| Civic engagement | Service & information design | Organize public information around what residents need to accomplish. | Organized by office ≠ Asked by step | Performance; Knowledge |

Contribution boundaries, impact classifications and limits stay on each case page, unchanged.

## Evidence reconciliation

| Figure or claim | Treatment |
|---|---|
| 800+ responses in nine days | Shown (*Research scale*); approved in the trust case. |
| 38 → 8; seven sprint teams | Shown (*Strategic output*, *Facilitation*); approved. |
| Four offices; 2+ years | Shown separately (*Organizational reach*, *Sustainment*); approved. Neither claims effectiveness. |
| One of 12 from 66,000+ | Shown (*Recognition*); approved in the career history. |
| ~10,000 channel sellers | **Shown once, on the Knowledge publishing case,** as the program’s size in 2021: about 10,000 sellers across 73 partner organizations. The owner cleared it on 4 December 2026. It is labelled as scope; reach, use, and learning were not measured. The employer stays unnamed. |
| 12 UX research studies | **Not shown.** No record found. |
| Employer names | **Not shown.** Employers stay described until the owner approves naming them. |
| Increased responsibility at the consumer-technology company | Only what is approved: “selected for Creative” and the six-month publishing assignment. No management authority is implied. |
| Revenue, productivity or ROI | None claimed anywhere. |

## Reference analysis

The reference site (bmanndesign.com) could not be reached from the build environment: the host does not resolve there. The work follows the directive's stated principles (recognizable tasks, consequential decisions, visible individual contribution, résumé access) without the reference. Allowing that host in the environment would permit a later comparison.

## Technical verification

Recorded with the commit that carries this file; see the pull request for the run of every suite (main, Atlas, studio, inquiry studio, Field Notes), `npm run build` and `npm run check:deploy`.

## Visual verification

Desktop and phone screenshots were inspected for:
- the homepage hero;
- selected work and *Evidence of my work*;
- the About career history;
- Work with me;
- the technical case.

Practice, Field Notes, the Atlas and individual case pages were not re-inspected, because their layouts did not change. Manual screen-reader and real-device testing was not done.

## Owner follow-up, 4 December: withheld material and house style

The owner confirmed that employers stay unnamed and that the résumé is available on request, and asked for every deferral to read as *directive, intentional and strategic*.

**Diagnosis.** The earlier copy led with what was missing ("Employers are described rather than named on this site"), gave no reason, and tucked the request into a `mailto:` link that does nothing without an email app. It read as an apology.

**Pattern.** Every withheld item now follows four steps:
1. Lead with the action (*Request my résumé*, *Request access*).
2. Say what the reader gets (*Employers, titles, and dates are on my résumé.*).
3. Give the reason as a choice (*I keep employers unnamed here, so confidential material stays protected and the work is read on its own terms.*).
4. Route the request through Contact with its own reason (`/contact/?reason=resume`, `/contact/?reason=access`), so it arrives with context and works without an email app.

The wording lives once, in `withheld` (`src/content/recruiter.ts`), and is used on Home, About, the career thread and every case page with a deep dive. Contact reasons are one list (`src/content/contact-reasons.ts`) shared by the form and the server; this also fixed the server rejecting *Technology collaboration*. `tests/positioning-dec04.spec.ts` checks that every offered reason is accepted and that the pattern appears on each page.

**House style.** The serial (Oxford) comma now applies to every list of three or more in page copy, case content, metadata, the social image and documentation. About 210 lists were corrected; the verbatim essay and the retired archive were left as they are. The rule is recorded in `AGENTS.md` and the deck foundation. No automated test enforces it: a pattern check cannot tell a list from a clause reliably, so it remains an editorial check.

## Owner follow-up, 4 December (later): headlines, two lines, and the seller figure

**Correction.** The owner clarified that “directive, intentional, and strategic” referred to the **formatting of the headlines**; the deferrals had not missed the mark. The deferral pattern above stays, since the owner is content with it while confidentiality is protected. The headline work below answers the actual request.

**Headlines.** Every heading on the public pages was audited against the deck foundation. Orange sat on generic nouns in section labels (“Selected *work*.”, “Evidence of my *work*.”, “Find the work by *capability*.”), so it stopped marking a turn; labels carried full stops as if they were claims; and the action, bold in the homepage H1, was emphasized nowhere else. The fix is one meaning per treatment (recorded in [the deck foundation](../design-system/DECK-FOUNDATION.md), “One meaning per treatment”): statement headlines use the owner’s three emphases, case titles keep one orange turn, directive subheads and the six selected-work headlines lead with an orange verb, and labels carry no emphasis. The “Where to go next” group labels keep each capability’s own capitals (“More Business & Commercial Strategy work”).

**The two lines** (owner approved the proposed placement):
- About’s H1: “I **investigate** what else is ==possible== through understanding *what already exists*.” It replaces “I investigate why outcomes and their explanations part ways.”
- Practice opens with the premise, in italics above *Test. Show. Enable.*: “Understanding as an instrument of discovery.”
- The technical case’s Atlas section is titled “The Atlas of Inquiry: understanding as an instrument of discovery”; its first sentence says how the map turns what is understood into where to look next.
Both lines live once, in `src/content/recruiter.ts` (`aboutHeadline`, `instrumentLine`). The homepage headline and the employment pathway are unchanged.

**Seller figure.** Cleared by the owner (“a five year old figure”). Shown once, on the Knowledge publishing case, as the program’s size in 2021, labelled as scope; see the evidence reconciliation above. A sweep of the built pages and the repository found no employer name on any public page; one review document that named the employer beside a result was generalized. Deep dives remain in private storage only.

## Outstanding owner decisions

1. ~~Naming employers.~~ Decided 4 December: employers stay unnamed.
2. ~~Publishing a public résumé.~~ Decided 4 December: the résumé is sent on request through Contact.
3. ~~Clearing the ~10,000-seller program scope.~~ Cleared 4 December; shown once on the Knowledge publishing case as program scope.
4. Review of the headline formatting on the preview (one meaning per treatment), and of the six capability labels and plain headlines, which are editorial framings.
5. Production deployment: merging the pull request.

## Future development (not built)

The directive's future deliverables need real investigations first and are not drafted as completed work:
- an executive decision brief;
- a market opportunity assessment;
- a technology adoption assessment;
- an industry outlook;
- a comparative technology evaluation.

The case model already carries the fields these would need: figures with basis, decisions, alternatives, limits.
