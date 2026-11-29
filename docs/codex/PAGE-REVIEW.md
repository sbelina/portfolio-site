# Pages for Sam to review

This is the proposed editorial page inventory, including writing. The feature branch has a production-safe Home/Investigations shell and local-only synthetic reading templates; see [implementation status](IMPLEMENTATION-STATUS.md). That technical implementation does not approve the proposed real pages below. All approval fields begin empty. The 27 October [editorial alignment](OCT-27-2026-EDITORIAL-ALIGNMENT.md) updates the six-area review grouping and [claim corrections](OCT-27-2026-CLAIM-CORRECTIONS.md); the older `documentation-recovery` fragment remains a claims reference. Existing single-page excerpts are not approved standalone pages.

**Review → request changes or approve an exact revision → choose Publish → confirm live.**
You may approve without publishing, or defer a piece.

The canonical structured inventory is [page-review.json](page-review.json). Keep this readable table synchronized when a record changes. It is a planning list, not a live publishing control.

## Writing: full manuscripts needed

| Piece | Proposed destination | Material ready to inspect | Review | Approval | Publication |
| --- | --- | --- | --- | --- | --- |
| [A Spotlight on The Bends](../../writing/review/the-bends.md) | `/notes/the-bends/` | Excerpt + context | Needs manuscript | None | Not verified |
| [The Calculus of Syntax](../../writing/review/calculus-of-syntax.md) | `/perspective/calculus-of-syntax/` | Excerpt + context | Needs manuscript | None | Not verified |
| [Conjunction Conjecture](../../writing/review/conjunction-conjecture.md) | `/writing/conjunction-conjecture/` | Full manuscript (29 Nov) | Published verbatim | Owner merge of PR #32 | On branch; live after merge |
| [AI: A Tool vs. A Toy](../../writing/review/tool-vs-toy.md) | `/perspective/tool-vs-toy/` | Excerpt + context | Needs manuscript | None | Not verified |
| [The mundane is evidence.](../../writing/review/mundane-evidence.md) | `/notes/mundane-evidence/` | Excerpt + context | Needs manuscript | None | Not verified |
| [The Evolution of the Federal Minimum Wage](../../writing/review/archive-wage.md) | Placement to decide | Description | Needs manuscript | None | Not verified |
| [The Dead Internet Theory](../../writing/review/archive-dead-internet.md) | Placement to decide | Description | Needs manuscript | None | Not verified |
| [The Singularity: Humanity’s Ascent to a Hive Mind](../../writing/review/archive-hive-mind.md) | Placement to decide | Description | Needs manuscript | None | Not verified |
| [Mourning Coffee](../../writing/review/archive-mourning-coffee.md) | Placement to decide | Description | Needs manuscript | None | Not verified |
| [Ego eram, ultra pontem.](../../writing/review/archive-bridge.md) | Placement to decide | Description | Needs manuscript | None | Not verified |
| [What’s left?](../../writing/review/archive-left.md) | Placement to decide | Description | Needs manuscript | None | Not verified |

## Investigations: existing summaries need source and page review

Existing summaries are in [src/data.ts](../../src/data.ts). The linked outlines below are public-safe planning records, not full manuscripts or cleared evidence. Review each against the [evidence rules](EVIDENCE-RULES.md) before making a full page.

| Proposed page | Proposed URL | Review | Approval | Publication |
| --- | --- | --- | --- | --- |
| [Claims operations](review-candidates/claims-operations.md) — diagnosis, earlier review, distinct learning artifacts | `/investigations/claims-operations/` | Needs source review and full manuscript | None | No canonical page |
| [Enterprise AI](review-candidates/enterprise-ai.md) — proposals and needs | `/investigations/enterprise-ai/` | Needs source review and full manuscript | None | No canonical page |
| [Civic services](review-candidates/civic-service.md) — residents' questions | `/investigations/civic-service/` | Needs source review and full manuscript | None | No canonical page |
| [Trust research](review-candidates/brand-research.md) — agreement and influence | `/investigations/brand-research/` | Needs source review and full manuscript | None | No canonical page |
| [Telematics](review-candidates/telematics.md) — program question and research recovery | `/investigations/telematics/` | Needs source review and full manuscript | None | No canonical page |
| [Accessibility + AI](review-candidates/accessibility-ai.md) — code recovery and human review | `/investigations/accessibility-ai/` | Needs source review and full manuscript | None | No canonical page |

`/#documentation-recovery` and its UUID remain a legacy claims-knowledge reference. Its research-recovery material belongs in the telematics draft. It is not a seventh independently measured investigation and has no approved standalone destination.

## Landing pages and patterns

| Proposed page | Proposed URL | Review | Approval | Publication |
| --- | --- | --- | --- | --- |
| Home | `/` | Needs page draft | None | Not verified |
| Investigations | `/investigations/` | Needs page draft | None | Not verified |
| Patterns | `/patterns/` | Needs page draft | None | Not verified |
| Perspective | `/perspective/` | Needs page draft | None | Not verified |
| About / contact | `/about/` | Needs page draft | None | Not verified |
| Archive | `/archive/` | Needs page draft | None | Not verified |
| Constellation map (optional) | `/map/` | Needs page draft | None | Not verified |
| Delivered ≠ Complete | `/patterns/delivered-not-complete/` | Needs page draft | None | Not verified |
| [Related. Not equivalent.](review-candidates/related-not-equivalent.md) | `/patterns/related-not-equivalent/` | Needs case-specific source and relation review | None | No canonical page |

## What you review before approving

- The complete text and your contribution/credit.
- Title, description, URL, and page layout.
- Sources, qualifications, media rights, and accessibility.
- Connections and the reason each one appears.
- The exact previewed revision and the scope of the approval.

Checking a box in a Markdown worksheet is not a secure publishing mechanism. The editor must record the authenticated approval and publication separately, as described in [the workflow specification](WRITING-REVIEW-WORKFLOW.md).
