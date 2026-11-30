# Emphasis review: headlines and accent words (proposal, 28 November 2026)

Status: **proposal for owner review. Nothing on the site has changed.** The H1 and case titles stay as approved until the owner chooses.

**Owner decision, 30 November, for the H1:** three kinds of emphasis, each on its own phrase: **avoid** in bold, *costly solutions* in orange, *misunderstood problems* in italics. Proposal 1 below (one emphasis) is declined for the H1; the pattern is recorded in [the deck foundation](../design-system/DECK-FOUNDATION.md). The other proposals still await the owner.

## What the authorities advise

- **Use emphasis rarely, and one kind at a time.** Butterick, *Practical Typography*: use bold or italic as little as possible, and treat them as mutually exclusive, because overuse "leaves you nowhere to go when you need to emphasize a word" ([bold or italic](https://practicaltypography.com/bold-or-italic.html), [summary of key rules](https://practicaltypography.com/summary-of-key-rules.html)). Headings need only subtle emphasis ([headings](https://practicaltypography.com/headings.html)).
- **Italic emphasis is an occasional aid.** *The Chicago Manual of Style* (7.50 in recent editions) treats italics for emphasis as an occasional adjunct whose force drains with overuse ([CMOS Q&A](https://chicagomanualofstyle.org/qanda/data/faq/topics/ItalicsandQuotationMarks.html)).
- **Put the emphasis where readers already stress it: the end.** Gopen and Swan, "The Science of Scientific Writing" (*American Scientist* 78:6, 1990): readers give the most weight to the end of a sentence, the *stress position*; emphatic or new material placed elsewhere is misread or lost ([text](https://www.win.tue.nl/~wstomv/quotes/science-of-scientific-writing.html)). This matches the long-standing advice to place the emphatic words of a sentence at the end.
- **Design guidance treats one coloured word per headline as a tell** of generated pages (`anthropics/skills`, `frontend-design`). The deck foundation makes the accent word a deliberate signature, so the owner's rule stands; the guidance argues for using it where it carries meaning, not everywhere.

## What the site does now (built pages, 28 November)

| Measure | Count |
| --- | --- |
| H1 and H2 headings across 27 pages | 396 |
| Headings with an orange accent word | 32 |
| Homepage H1 | two kinds of emphasis at once: *costly solutions* in heavier ink and *misunderstood problems* in orange |
| Case titles with the accent at the end (stress position) | 3 of 9: *retyping*, *verified*, *apart* |
| Case titles with the accent mid-sentence | 6 of 9 |
| Bold on the longest case page (claims operations) | 66 in about 4,600 words, one every 70 words |

## Proposals (choose any; each is independent)

1. **H1: one emphasis, at the end.** Keep the words; drop the heavier ink and keep orange on *misunderstood problems*. Both rules then agree: one kind of emphasis, in the stress position.
2. **Case titles: move the turn to the end**, keeping the facts each title already states:

   | Now | Proposed |
   | --- | --- |
   | 38 AI proposals came down to ==eight== shared challenges. | 38 AI proposals came down to ==eight== shared challenges. *(keep; or)* 38 AI proposals, sorted into ==eight shared challenges==. |
   | The app worked. Whether people would ==recommend== it was another question. | The app worked. Would people ==recommend it==? |
   | Voting answers, reorganized around the ==steps== residents take. | Voting answers, reorganized around each resident’s ==next step==. |
   | Passing automated checks left a ==separate== question open. | Passing automated checks left one question ==open==. |
   | Six scattered sources became ==one== shared binder. | Six scattered sources, ==one binder==. |
   | A content library re-tagged for the people ==using== it. | A content library, re-tagged for the people ==who use it==. |
   | One shortcut replaced years of ==retyping==. / “Complete” now means ==verified==. / Two measures, kept ==apart==. | keep |

3. **Accent words only in the H1 and case titles.** Section headings (for example “Find the work by *capability*”, “Each method links to the *work* that shows it”) lose the orange; *Related. Not equivalent.* keeps it as the signature.
4. **Bold only for the finding.** At most one bold phrase per paragraph, kept for `**finding**` as the deck grammar intends; labels and terms use plain text or `*label*`.

Changing case titles requires `npm run release:prepare` and the owner's merge, as for any case text.
