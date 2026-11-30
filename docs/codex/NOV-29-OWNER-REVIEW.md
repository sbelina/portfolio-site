# Owner review, 29 November 2026

The owner supplied the full Conjunction Conjecture manuscript and a review of the site. This records what was done on PR #32 and what remains the owner's call.

## Done

- **Conjunction Conjecture** published word for word at `/writing/conjunction-conjecture/` (Article data, Field Notes breadcrumbs, sitemap). Field Notes links to it and says it is the one essay published in full.
- **Work with me** (`/work-with-me/`, in the menu and behind the homepage's *Work with me*): when to bring me in; four entry points (organizational diagnosis; research and measurement strategy; strategic discovery and innovation; knowledge and systems enablement), each with what I investigate, what you receive and the case studies that demonstrate it; how an engagement unfolds (Test. Show. Enable. as six working stages); ways to work together with typical lengths; what you take away; where the practice is going. Owner's wording throughout, in first person.
- **Readiness to lead** (About): complex discovery initiatives, cross-functional research programs and strategic problem framing, each supported by a sentence taken from an approved case. No formal title is implied.
- **Five overlapping capabilities** (About), in the owner's wording, unnumbered (not a sequence).
- **Career closing line** replaced with the owner's: "I bring investigative and systems-design capabilities into the earliest stages of institutional decision-making, where understanding the problem can change the direction of the solution." The ask now also names discovery work to lead.
- **Contact** now opens "What are you trying to *understand*?" and names a role to lead, a problem, a research collaboration, teaching and speaking; it links to Work with me.
- **Capabilities** reclassified by what each case demonstrates, with a new *Facilitation and alignment* capability: see [CAPABILITY-REVIEW.md](CAPABILITY-REVIEW.md).
- **Audit fixes:** the homepage field is labelled a *selection* of case studies; Practice links use each case's distinctive name (the setting label "Insurance operations" had appeared 13 times); the short read now comes before the contents list on every case; the homepage results show one figure per case.

## Owner's decisions, later on 29 November

- **Prices:** none published. *Work with me* says there is no price list and recommends reaching out ("Reach out", to Contact). No free introductory conversation is offered on the page.
- **AI crawlers:** training crawlers stay blocked at Cloudflare (`ClaudeBot`, `GPTBot`, `PerplexityBot`). The generated `/llms.txt` maps only what the sitemap already publishes.
- **The 445,786 figure:** the owner asked what it was. It is the Operational automation case's AutoText counter: on 24 November, before publication, the owner confirmed the counter reports characters, which is why the case says characters and models about 33 hours rather than the draft's 20.64 days. It stays as published unless the owner finds the counter says otherwise.

## Built from the Anthropic resources review

See [ANTHROPIC-RESOURCES-REVIEW.md](ANTHROPIC-RESOURCES-REVIEW.md).

- *Work with me*: "What an engagement doesn’t include", four boundaries drafted from commitments the site already makes, for the owner's review; and the fees note above.
- `/llms.txt`, generated at build time from the approved projection and the page registry; a test holds it to the sitemap.
- A cold-reader test (an AI reader with no context; a simulation, not a human observation) of *Work with me*, About and two cases. Fixed from it:
  - Operational automation said "colleagues and two managers" adopted the shortcuts; the owner's record is the peers, a supervisor and a manager.
  - The career thread said the storm workflow cut "those chats" by a third; the owner's estimate is chat time.
  - The Claims contribution still said "wrote the paperwork guide"; it now credits the guide as a collective effort, as the rest of the case does.
  - "The four offices are the whole state" now reads "These four offices are all of the offices in the state."
  - "click counts … are not located" now reads "have not been found".
  - *Work with me*: the entry points are introduced as starting points, not "conditions"; the six stages now explain where Test. Show. Enable. sits.
- Left for the owner (judgement calls the reader raised): the Operational automation headline "One shortcut replaced years of retyping" may read as an overclaim next to about 33 modelled hours; About's "Described by function; the official title is on the résumé" read as evasive; the gap between the job history and a strategist's pitch is left for the reader to close; the repeated source and limitation notes crowd the case pages.
- Field Notes tagging prompt: the note sits in its own tags, two examples fix the reply, and the owner's most-used tags are offered for reuse.
- Silent failures: the contact form, deep-dive records and the Access check now log why they failed (never visitor data or tokens), and the scheduled sort no longer stops when the trash purge or one note fails.
- `AGENTS.md`: superseded history moved to [DECISIONS-LOG.md](DECISIONS-LOG.md); known pitfalls added.

## 30 November, owner directions

- **Homepage H1:** **avoid** bold, *costly solutions* orange, *misunderstood problems* in Montserrat's own italic (preloaded on the homepage). Social image re-rendered. Pattern recorded in the deck foundation.
- **Where to go next:** each listed case leads with its first verb in orange (`caseVerbs`); its outcome tag looks different by kind (shared `OutcomeShape`: dot, ring, square, arrow, diamond, dashed ring; teal for what still holds), and its setting is muted beneath.
- **Homepage field and its hero picture:** all nine cases (the layout had been dropping the three newest); each far end takes its outcome's shape, with a key in words; labels carry a ground-coloured outline so the dotted pattern never runs through them.
- **Link rows** on About, Contact, Field Notes and Work with me are spaced.
- **Evidence and provenance** removed from case pages (owner: not useful). Evidence still appears in each case's How I know.
- **Knowledge publishing corrected** to the owner's account: the tags served internal reporting, and adding a report had to include all connected content; the same quarter appeared as q1_2020 and as q1, 2020, beside tags naming quarterly projects and published collections; Sami was asked to review them and design a system that condensed them and supported growth through patterns and rules for what is tagged, how, when and why. The representation audit and the collections are unchanged. **For owner review:** the new title ("Reporting tags, condensed into *rules* the team could grow."), the pair (Same quarter ≠ Same tag) and the interpretation sentence are drafted from that account.

## 30 November, positioning update

The owner shared a positioning review: the résumé establishes immediate job fit, LinkedIn discoverability, and the portfolio credibility through demonstrated contributions, around one narrative (“I improve how organizations work by investigating underlying problems, developing practical solutions and enabling people to implement and sustain change”). Built on the portfolio:

- Identity *Organizational Effectiveness & Applied Research*; H1 “I **find** why *operations break down* and make the fix ==stick==.”; the line “Process improvement · Knowledge systems · Research-informed change”; the new lead. Social image re-rendered.
- Cases listed operational-first; the homepage features claims verification, the binder and operational automation; claims leads with 2+ years in use rather than page views.
- Four professional functions above the capabilities, on the homepage and the case index. *Organizational enablement* needed evidence beyond facilitation, so one capability was added, *Change implementation and adoption*, for the claims, binder and automation cases (each documents training, onboarding or peer adoption).
- About: “What I’m ready to contribute” replaces “What I’m ready to lead”, five areas in the review's wording, each linked to the cases that show it.
- Not changed: employers stay unnamed on the portfolio (the review's LinkedIn text names them; that is the owner's choice for LinkedIn); the intellectual practice (Test. Show. Enable., Related. Not equivalent., How I Know, Atlas, Field Notes, experiments).
- For the owner's résumé and LinkedIn, not the portfolio: the review's “800+ responses in nine days” and “12 UX research studies” are not in the approved case evidence; the site says only “more than 800 responses”. Vote Huntsville reach is published as 16,000 (as the organization reported); 20,000 stays withheld.
