# The portfolio deck as the design foundation

**Owner direction, 22 November 2026:** the owner’s nine-slide portfolio deck (*Sami Belina, Portfolio*) is “the base of the design system”. It governs:

- which word in a headline to change, and how;
- the language and colours;
- how work is visualized;
- the imagery that connects problems to their solutions.

New pages and components start from these rules. Where an earlier document conflicts, this one wins for presentation. The [evidence rules](../codex/EVIDENCE-RULES.md) still win for claims.

The deck file itself is **not** stored in this public repository. It contains figures that need source review (see *Guardrails*). These rules describe it in words.

## The final version: *Designing Better Questions About Trust*, 22 November

The owner supplied the Trust case interview deck (*Sami Belina · Designing Better Questions About Trust*: five spreads and two appendices) as **the final version**. Where it differs from the nine-slide deck below, **the final version wins.** The file is not stored here.

| Element | Final version |
| --- | --- |
| Spread labels | **The first view** (muted) and **What held** (accent colour), replacing *The label* and *What the evidence showed* |
| Lower row | **My role** with a case-specific partner: *Who did what*, *Whose experience is missing?*, *Fieldwork*, or *What changed* |
| Kickers | numbered and accent-coloured: `01 · THE RESEARCH CHALLENGE` |
| Footer | a series line, `Sami Belina · Designing Better Questions About Trust`, then `01 / 05` |
| Type | one sans-serif family, including italic sans for principles and asides (no serif) |
| Cover statement | “I diagnose gaps in understanding and design the conditions that empower people to make **informed** decisions.” Kicker: *Research leadership*. **Adopted as the site H1 on 23 November, with “leaders” for “people”, because anyone can be a leader.** |
| Test. Show. Enable. | “Diagnose the gap, then design the conditions that close it.” **Test:** diagnose the gap, where a measure, definition, or category has drifted. **Show:** make evidence and uncertainty visible so people reach defensible interpretations. **Enable:** design the conditions people need to make informed decisions. *(Now used on the site.)* |
| Across cases | agreement ≠ trust · delivered ≠ verified · 38 proposals ≠ 38 needs · passing checks ≠ accessible. **The site follows this (owner decision, 23 November):** Connections and the homepage illustration now say *Delivered ≠ verified*, replacing *Delivered ≠ complete*. The archived title *When “complete” still generated work.* is unchanged |
| Honest closing line | “Proposals are recommendations, not completed outcomes. The full framework was not implemented; no revenue or retention impact is claimed.” A *Limits* line in deep dives |

**Imagery added by the final version:**

- Fog strands from different starting points cross an orange *designed conditions* line, braid as “held together, still distinct”, and end at an orange *informed decision* bar.
- A shaded band between two curves, marked ≠ *the gap*.
- A funnel spiral for question order, labelled “shapes are not data”.
- Audience lanes for the framework, with the unsampled group dashed and labelled “championed; not sampled”.
- A timeline with a dashed, proposed future.
- A filled-squares bar for fieldwork reach.

The figure types now include *The sequence I set*, *My proposed framework*, *Sanitized instrument* and *Timeline*. Each still states its caveat.

## 1. Headlines: one word carries the turn

Every headline is two short lines. The first states the familiar reading (the label); the second turns it. **One word is set in the accent colour: the word that carries the change**, the one that would be different if the old assumption were still true.

| Slide | Headline | Accent word, and why |
| --- | --- | --- |
| Positioning | I uncover the … factors **beneath** outcomes | *beneath*: where to look |
| Claims, Test | Errors repeated. **Timing** was the problem. | *Timing*: the actual cause |
| Claims, Show | “Complete” now means **verified**. | *verified*: the new definition |
| Claims, Enable | What admins knew became **teachable**. | *teachable*: the new capability |
| Trust | Trust **separate** from agreement. | *separate*: the measurement split |
| AI challenge | 38 proposals. **8** shared challenges. | *8*: the synthesis |
| Pattern | Related. **Not** equivalent. | *Not*: the distinction |
| Close | Where I’d **start**. | *start*: the invitation |

**Rules:**

1. At most one accent per headline.
2. Never accent a word only for decoration.
3. A short rule sits under the headline’s first word.
4. In a subhead, accent the verbs of action (“so leaders can **decide** … teams can put it into **practice**”).
5. In markup, the accent is `<em>` (Markdown `*word*`), styled in the accent colour at the headline’s weight. Its meaning never relies on colour alone, because the word is still emphasized for screen readers and in print.

### Three emphases in a headline (owner pattern, 30 November)

The homepage H1 is the model: “I make it **easier** for *people and technology* to improve ==each other’s== work.” (4 December; earlier models: “I help organizations **avoid** ==costly solutions== to *misunderstood problems*.” and, on 30 November, the problem in italics.)

- **The action is bold**, in ink at a heavier weight (`<strong class="pc-weight">`).
- **The cost is orange**: it carries the turn (`<em class="pc-accent">`), and stays the headline's one orange phrase.
- **The problem is in italics** (a plain `<em>`), set in Montserrat's own italic, not a slanted copy of the upright face.

Never a second colour, and never an underline: underlines stay for links. Each emphasis is a different kind, so none relies on colour alone. This replaces the 23 November rule (cost in bold ink, problem in orange); see the [decisions log](../codex/DECISIONS-LOG.md).

### One meaning per treatment, everywhere (owner request, 4 December)

The owner asked for headline formatting that is “directive, intentional, and strategic”. An audit of every heading on the public pages found the site had drifted from rules 2 and 4 above: orange sat on generic nouns at the end of section labels (“Selected **work**.”, “Evidence of my **work**.”, “Find the work by **capability**.”, “Questions I keep **returning** to.”), so the colour stopped marking a turn and diluted the homepage H1’s real one; labels carried full stops as if they were claims; and the action, which the owner’s H1 model sets in bold, was emphasized nowhere else. The rule now applied (`src/design/Emphasis.tsx`, checked by `tests/headline-emphasis.spec.ts`):

| Headline kind | Treatment | Examples |
|---|---|---|
| A page’s statement headline (homepage, About, Work with me, the technical case) | the owner’s three emphases: the action bold, the subject italic, the turn orange, using only the roles the sentence has | I **investigate** what else is ==possible== through understanding *what already exists*. |
| A case title | one orange word for the turn (§1) | Reporting tags, condensed into ==rules== the team could grow. |
| A directive subhead, and each listed case | the verb of action in orange (rule 4; the 30 November list direction) | ==Understand== what influences customer trust. · What could we ==accomplish== on your team? |
| A label (a section name) | no emphasis, no full stop | Selected work · Evidence of my work · Where my work begins |
| A principle | Montserrat’s italic, set apart | *Understanding as an instrument of discovery.* (opens Practice) |

Directive: the emphasis lands on what is done. Intentional: each treatment means one thing, and nothing is emphasized for decoration. Strategic: the actions a hiring leader skims for (the six selected-work headlines, the collaboration invitations) carry the accent, and labels stay quiet. The protected signatures keep their own forms.

### Where to go next (owner direction, 30 November)

At the end of a case, each listed case leads with its **first verb in orange**, in place of the title's own accent word (`caseVerbs` in `src/content/primary-evidence.ts`). Beside it, the outcome tag looks different by kind, and always says its kind in words:

| Outcome | Look |
|---|---|
| In use, recurring (it still holds) | teal, filled dot or ring |
| Adopted, led to further work, recognized (it happened) | ink, square, arrow or diamond |
| Proposal | muted, dashed |

### Who the headlines are for (23 November)

The designed-for reader is a hiring leader or institutional decision-maker skimming for 10 to 60 seconds. They scan headings, bold text and numbers for:

1. who this is;
2. which of their problems it solves;
3. proof of what changed, and where;
4. this person's own part;
5. whether the method holds;
6. how to make contact.

Every headline should answer one of these. Case titles lead with the outcome or the turn, with one accent word, and carry a domain label above them. Section headings state the content and do not pose rhetorical questions, except for the contact invitation.

### Verbal stress in running text (owner direction, 23 November)

Text formatting carries the emphasis a speaker would give. Use it sparingly: at most one *turn* per passage.

| Mark | Written | Use | Example |
| --- | --- | --- | --- |
| **The turn** | `==Delivered ≠ verified.==` | The distinction a passage hinges on. Orange and bold, the body-text partner of the headline accent | ==Agreement ≠ trust.== |
| **The finding** | `**still cited in strategy briefs**` | What a reader should keep. Bold | **The grant was awarded.** |
| **A label or spoken stress** | `*the app needed updating*` | A word people used, or one stressed when said aloud. Italics | “Complete” now means *verified* |
| **A link** | a real link | Underlined. **Underlines belong to links only**; never underline for emphasis | — |

`src/content/emphasis.tsx` renders these marks safely (no HTML passes through) and strips them from titles, metadata, and search. Orange in body text still needs a contrast check on each surface.

### Punctuation (house style, owner direction, 4 December 2026)

Every list of three or more takes the serial (Oxford) comma: *research, strategy, and technology*; *how, when, and why*. It applies to page copy, case content, metadata, alt text, the social image and documentation. Verbatim essays, direct quotations and the retired archive keep their original punctuation.

## 2. The case grammar (one case, one spread)

Each case or case part is laid out the same way. This is the site’s *four questions* in the deck’s own vocabulary:

| Deck element | What it holds | Four questions |
| --- | --- | --- |
| Kicker: `FIELD · CASE 01, 1 OF 3 · TEST — DIAGNOSING A CROSS-DEPARTMENT FAILURE` | section · position · move — topic | — |
| Headline with accent (§1) | the label, then the turn | — |
| **The first view** (was *The label*) | the familiar reading or proxy people relied on | What was the problem |
| **What held** (was *What the evidence showed*) | what testing it revealed | How I knew |
| `FIG. NN · TYPE · caveat` | the visual and its evidence status (§4) | — |
| **My role** | what I did, unassigned or not | What I did |
| **What leadership changed** / **What changed** | the decision and what lasted | What changed |
| Italic serif line | the principle, e.g. *The cost of an error depends on when you discover it.* | — |
| Footer: `— Trade-off: …` | the cost of the change, honestly | What I’d do differently |
| Footer: italic question `→` | the next question, which links onward | — |

## 3. Surfaces, colour and type

| Surface | Used for | Ground | Text | Accent |
| --- | --- | --- | --- | --- |
| **Beneath** (dark) | how I think, the pattern, where I’d start | near-black | warm cream | bright orange |
| **Field** (paper) | cases and evidence | warm paper | near-black ink | rust orange; **sage** for verification (the lens) |
| **Signal** (orange) | the practice: Test. Show. Enable. | orange | ink, with cream for the final move | — |

These map onto the implemented tokens. *Beneath* is the existing `observatory` surface, *Field* is `paper`, and *Signal* is a new orange panel. Each colour pair must pass contrast again before use, especially orange text on paper.

**Type in the deck:**

- **Headlines:** a heavy geometric sans.
- **Kickers and labels:** wide-tracked geometric capitals.
- **Principles and asides:** italic serif.
- **Body:** a light geometric sans.

The faces look like Outfit, Jost and EB Garamond, all SIL Open Font License families. Per AGENTS.md, use them only after the font files and licences are verified and self-hosted (`public/licenses/`). Until then the site keeps its system stacks.

**Frame:** thin rules and corner registration marks (`+`) make each spread read as an instrument plate. Page numbers are shown as `NN / NN`.

## 4. Figures say what they are

Every visual is labelled `FIG. NN · TYPE · caveat`. The type comes from this vocabulary, which matches the evidence classes:

| Type | Meaning | Deck caveats |
| --- | --- | --- |
| **Conceptual illustration** | the idea, drawn; positions and marks are illustrative | “positions illustrative”, “each mark illustrative; types from the log” |
| **Documented process** | a real process, simplified | “simplified comparison; strands are not transaction data” |
| **Artifact** | a condensed view of a real thing I made | “condensed from my guide”, “condensed view of the instrument” |
| **Interpretive synthesis** | a pattern across cases | “connections are schematic, not measured” |

A figure drawn later is also captioned *reconstructed for this portfolio*.

## 5. Imagery: how problems connect to solutions

| Mark | Means |
| --- | --- |
| Many faint strands, tangled | variation, noise, an unexplained outcome |
| One orange strand through them | the thread I followed |
| Strands settling into one calm line | the explanation holding; the change taking effect |
| **Lens** (sage ellipse) | a verification point, a check |
| **Plane** (orange slab across the line) | a commitment point: payment, a decision |
| × | a defect or failure |
| ○ on a line | a step |
| ■ | a decision or synthesis point |
| Dotted line | uncertain, inferred or before |
| Solid line | established, or after |
| Fan-in to a block, fan-out to audiences | knowledge pooled, then transferred |
| ≠ chip between two terms | the gap: definition, representation or measurement |

**Colours in drawings (23 November):** conceptual images use only the deck palette.

| Colour | Means |
| --- | --- |
| Ink, solid | established |
| Ink, dotted | inferred or an explanation |
| Orange | the thread, the turn, or a failure point |
| Sage (`--sage`) | a check or verification: the lens, the geometry, a change that moved verification |
| Pale line | faint strands and construction |

The violet, coral and teal status colours stay for labelled text states, not for imagery. `tests/interactions.spec.ts` checks this.

Before and after are shown as two parallel lines, Before above After, with the moved element connected by a dotted line. This is the deck’s *Pay → Verify* over *Verify → Pay*.

## 6. Language

- **Short declaratives.** “Change runs on assumptions. I surface the ones worth questioning.”
- **Labels in quotation marks.** The thing being tested is a word people used: “Errors”, “Complete”, “Looks good”, “Trust”.
- **Questions as navigation.** Each spread ends with the question the next one answers: *How do I think? → Where did it start? → So what changed? → How did it last? → Can it change a measure? → What about 38 ideas? → What’s the pattern? → Where would I start?*

## 7. Guardrails when moving deck material to the site

- **18% → 7.6%:** slide 4 shows “~18% → 7.6%” with an arrow. The evidence rules (27 October correction) withdraw that before-and-after comparison, because the figures have different scopes. The arrow implies a reduction even with the caption. **Do not reproduce it on the site** unless the owner re-decides with sources.
- **Dates:** the “2025” in slide kickers is a date call-out. The owner asked to avoid those.
- **Identity:** the deck’s identity line is *Organizational Diagnosis & Change*; the site and LinkedIn use *Research & Innovation Strategist*. The owner chooses one, or decides when each is used.
- **New facts in the deck still need the normal review before publication:**
  - “chosen from three designs I proposed”;
  - partners use the measure to steer briefs;
  - presented to my branch, then statewide training;
  - adjusters now verify before paying;
  - the local manager formed a training team;
  - the sprint runs annually and new tools were adopted.

## Where it is applied

- **Claims service blueprint:** corrected to the deck’s documented process (photo reviewed → salvage if uncertain → paid once picked up; the deck’s defect types).
- **Deep dives:** built in the deck grammar (§2), with accent headlines (§1), figure labels (§4) and question links (§6). See [deep dives](../codex/DEEP-DIVE.md).
- **Interlude:** already a *Beneath* surface. Its drawing is a conceptual illustration.
- **Next:** accent headlines and the case grammar on public case pages; the *Signal* panel for the practice; the imagery kit as reusable SVG components; and the fonts, once their licences are verified.

## Type: the owner's rules, and fonts pending (24 November 2026)

The owner is choosing the fonts, from their own inspiration. Until then the site uses the system stack. These rules govern the choice; they came from the owner's reference:

1. **Two fonts at most:** one for headings, one for body.
2. **Match the font to the portfolio:** investigative, editorial, precise.
3. **Free fonts are fine.** Google Fonts and other openly licensed families (OFL) are acceptable. Self-host the files; don't load from a third-party CDN. Record each licence in `public/licenses/`.
4. **Consistency matters more than the specific font.** One type scale (see the rhythm and type rules in `NOV-23-CONSOLIDATION.md`: .875 / 1 / 1.25rem, headings, display).

**Pairing strategy** (owner's second reference): contrast with cohesion. The pair should look different enough to create hierarchy and share enough to belong together. The options are one family in two weights, two sans-serifs with different character, or deliberate contrast (a serif for headings with a sans for body). The current mono labels and figure captions are a third voice; when fonts are chosen, decide whether they stay as the system monospace or become part of the body family.

## The short read (24 November 2026)

Every public case study opens with **The short read**, after the owner's reference:
- a short orange rule and a spaced capital label;
- four numbered points (01–04), each an orange number with a bold title and a quieter line beneath: *What changed, The problem, What I did, How I knew* (with sources).

It replaces the earlier *At a glance* block, keeping the same approved text and the result-first order.
