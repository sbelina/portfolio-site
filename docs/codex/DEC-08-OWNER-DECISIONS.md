# Owner decisions, 8 December 2026

The owner's answers to the five decisions in directive [PC-2026-12-08 rev B](PC-2026-12-08-RECRUITMENT-DIRECTIVE.md) (§2.2), given in the working session on 8 December 2026 after the owner sent the directive with “Run it publish it let's do it”. The owner's words are quoted as given. Where an answer departs from the directive's recommendation, the answer governs. These are editorial decisions, not factual corrections: approving a headline or title verifies no claim.

## Live strings before these decisions

Read from `main` (95f89f0) and from producingcuriosity.com on 8 December; the two matched.

| Element | Live text |
| --- | --- |
| Identity | Sami Belina · Applied Research & Systems Strategist |
| H1 | I help organizations avoid costly solutions to misunderstood problems. |
| Tagline | Increasing understanding, effectiveness, and adaptability in complex systems. |
| Lead | I investigate the human, informational, and operational conditions shaping outcomes—helping institutions uncover overlooked problems, redesign how their systems work, and strengthen people’s ability to make informed decisions and navigate change. |
| Guiding principles | Neither the locked foundational principle nor “I investigate what else is possible through understanding what already exists” appears on the public site. |

The 7 December H1 and identity line were recorded in governance (PR #34) but never shipped.

## Decisions

| ID | Decision | Status |
| --- | --- | --- |
| Identity | **Human-Centered Research & Evaluation Specialist** replaces *Applied Research & Systems Strategist* on the site and as the master résumé's identity. | Approved; implemented in the presentation PR (2b, awaiting the owner's merge) |
| D1 | H1: **“I help organizations catch problems ==early== and fix the real cause.”** (owner correction, 9 December: “Conditions before blame:” removed) Line under it: **“Shown in four investigations: claims operations, brand trust, civic participation, and AI accessibility.”** The homepage lead stays as it is. | Approved; implemented in 2b; glance test (directive §12) not yet run |
| D2 | The locked foundational principle is primary. “I investigate what else is possible through understanding what already exists” goes on About, with the owner's practice and purpose sentences. | Approved; implemented in 2b |
| D3 | The intro is a piece of the Observatory, not an opener. | Approved; implemented in PR #35 (merged and live) |
| D4 | “Human in the lead” in the AI accessibility descriptor and body; the case explains how it differs from “human-in-the-loop” and links to an in-depth piece. Claude drafts the piece; it publishes only after the owner approves it. | Approved; descriptor and body implemented in 2b; piece not yet drafted |
| D5 | Résumés by request through the existing Contact flow; the public résumé link stays disabled. | Approved; no change needed |

### Identity

The directive (§2.1) lists *Applied Research & Systems Strategist* as owner-locked on 24 November, and the 7 December amendment kept it. The owner reopened it on 8 December. They first offered “Complex Systems Analyst” in their own text, then asked for a title in common use:

> Offer something recruiters and hiring managers in industries, fields, institutions, and organizations I intend to join use.

From four candidates matched to the roles in the owner's private opportunity review (evaluation practices, human-centered design research, and research or analyst roles in consulting and insurance), the owner asked to mix *Research & Evaluation Specialist* and *Applied Researcher & Evaluator*, then answered “I bang research and elf lol specialist with the human option”. That answer was garbled in transcription. It was read back as Applied Research + Evaluation Specialist + human-centered, and the owner chose **Human-Centered Research & Evaluation Specialist** from the versions offered.

It remains the one identity (7 December, §15); résumé variants stay capability groupings. It describes the work, not a formal employment title. Formal titles stay with each investigation's role.

### D1: the headline

Offered the current H1 and the directive's candidate, the owner chose neither and wrote their own source text:

> Make this into a named outcome the visitor gains: Complex Systems Analyst I specialize in recognizing early signals of systemic dysfunction, investigating their underlying causes, and designing interventions that prevent friction, overwhelm, and chaos. My practice brings together applied research, human behavior, information science, process design, technology strategy, and organizational change. My guiding principle: I investigate what else is possible through understanding what already exists. My professional purpose is to increase the effectiveness and adaptability of systems while strengthening the agency of the people within them.

On the drafts that followed, the owner said: “This feels like jargon… early is not meant to be all caps” (the capitals had only marked the orange word), then “One and two are closest but don't give the why me or what value this offers”. They then asked: “What does research show works-what's advised?”

The advice given, from the directive's own §14 sources and two NN/g guidelines:

- Recruiters screening résumés spent more time on job titles than on any other element (Ladders, 2018). The title carries the role, so the H1 need not.
- Scanners often see only a heading's first two words, so put the information-carrying words first ([NN/g](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/)).
- Say what you do and why you're different; a line that would work as well for a competitor fails ([NN/g](https://www.nngroup.com/articles/top-ten-guidelines-for-homepage-usability/)).
- Credibility comes from what people notice and can interpret (Fogg, 2003), so the proof sits right under the claim.
- Simple layouts that look like their category make the best first impression (Lindgaard et al., 2006; Tuch et al., 2012).

The owner chose the version that leads with the approach (“Approach first”). Checked against the directive's H1 acceptance criteria (§3.1):

1. **Outcome for the visitor:** problems caught early and the real cause fixed.
2. **Specific:** the outcome is concrete (caught early, the real cause fixed). The foundational principle no longer sits in the H1 (see the correction below); it opens Practice's philosophical section.
3. **Organizational and community value:** the H1 names organizations; the kept lead names people's ability to make informed decisions.
4. **No “actually”.**
5. **One accent:** *early* is the orange turn, in normal case. Its plain text is the sentence above without markers.
6. **Glance test:** not yet run; the D1 headline returns to the owner if it repeatedly fails task 1.

**Owner correction, 9 December.** On seeing the phrase again, the owner wrote “Conditions before blame? Ew no”. The prefix is removed everywhere: the H1, the page description, the social image and the drafts. The rest of the H1 is unchanged, and the glance test now tests the shorter H1.

“I help organizations avoid costly solutions to misunderstood problems” stays as a supporting benefit, as the directive asks, not as another hero.

### D2: the principles

> It can be part of the about page

Then, asked where the practice and purpose sentences should go: **All on About**. The homepage lead stays as it is.

- **Primary, locked:** “Before questioning people's decisions, investigate the conditions under which they're made.” It opens Practice's philosophical section (directive §6). Its first appearance on the site comes in the presentation PR.
- **On About, in the owner's words:** the guiding principle “I investigate what else is possible through understanding what already exists.”, the practice sentence “My practice brings together applied research, human behavior, information science, process design, technology strategy, and organizational change.”, and the purpose sentence “My professional purpose is to increase the effectiveness and adaptability of systems while strengthening the agency of the people within them.” Collective agency stays a purpose, not a demonstrated outcome.

### D3: the intro

> Move the intro into the observatory
>
> The intro is a piece of the observatory- not an opener

Implemented in PR #35: every page opens on its own content, and `/lab/` starts the sequence by choice ([states](../INTRO-STATES.md)).

### D4: the AI accessibility term

> Human in the lead and explain the difference with a link to an in depth remote of what the term is

(“remote” is read as a write-up.) Asked who writes it: **I draft, you approve**. The draft is a proposal: it uses only the case's approved material, it is marked as AI-assisted, and nothing publishes until the owner approves the definition and the wording. Until then the descriptor reads “Experimental technology assessment and human-in-the-lead evaluation”, and the case explains the difference without a link.

### D5: the résumé

**By request only.** The existing request flow stays; the public résumé link stays disabled until a separately sanitized résumé is approved.

## After 2a: figures, tagging and the automation headline

The owner's answers on 8 December, after the evidence corrections (#37) were live:

- **Guide views.** "guide-view count is at 855 as of today" (8 December 2026). The count is published rounded down and dated, as the directive requires for internal figures: *850+ views since it was posted, as of December 2026*. The exact count stays in the private registry. *2+ years in use across four offices* stays the Claims result on the homepage, because it measures continued use, while views measure access.
- **Tagging.** Asked whether conventions for what is tagged were written down and used, the owner answered: "Written and presented decision making behind the work to the team and discussed related work of data governance and conventional file naming". The case adds that account: the reasoning was written up and presented to the team, and related data governance, including file-naming conventions, was discussed. A rule-based system or rules the team adopted are still not claimed.
- **Automation headline.** The owner chose "Retyping the same forms, *automated*, then adopted by peers and managers.", "with a focus on showing how the job templates can be made easier and empowering the org to build on their own with a powerful story and example in the form of a presentation and templates copy of the autotext csv file to import and begin". The case's summary, response and transfer step now describe the presentation with a worked example and the template file colleagues could import and build on. The template file itself is not published: it holds the employer's form content. Whether others built their own templates was not recorded, so it is offered as the purpose, not as an outcome.

## Placed in 2b

- **The specialization sentence.** Asked whether it also appears on About word for word, the owner answered “1- yes”. It opens About's new section, with the practice sentence, the guiding principle and the purpose sentence, all verbatim.
- **The four professional functions.** Asked where they should appear, the owner answered “2- determine the best visibility and strategy for them”. Since the kept lead doesn't name them, they go where a reader looking for a role match reads, and never as one more list on the homepage:
  - in the case descriptors, the heading a scanner reads first, in each case's own terms: “Claims process evaluation, redesign and change enablement”, “Experimental technology assessment and human-in-the-lead evaluation”, “Research and measurement design informing enterprise strategy”;
  - as the Work collection's kicker;
  - first in the Person structured data's `knowsAbout`;
  - on the social preview image, under the H1.

## Placed in discovery (step 4)

Directive §6, on a branch stacked on 2b; its pull request opens once 2b merges. The migration and its deviations are in [the capability review](CAPABILITY-REVIEW.md#five-practice-areas-7-december-2026).

- **Five practice areas** replace the eight capabilities in one registry. Earlier `?capability=` addresses resolve and are rewritten to `?area=`.
- **Work** keeps one collection. The second, by-capability list under the cards is gone; each card names its areas instead.
- **Case pages** open with their methods, practice areas and a *How I know* link; method links land on stable anchors on Practice, which link back.
- **Practice** puts outputs, methods, case anatomy and How I Know first; the locked principle then opens the philosophical section, followed by the reasoning loop and the research agenda.
- **About** folds its five-role list into the narrative: the role that describes the practice, not an area, becomes “I develop continuing questions beyond the immediate demands of assigned projects.”, linked to the research agenda and Field Notes. The chronological history table already reads without the drawing.
- **Work with me** offers one starting point per area instead of four; the earlier anchors still land.
- **The Related Field** shows every case: past nine it grows a row at a time, with no ceiling.
- **The menu** reads “Notes” for Field Notes. A “(writing)” descriptor was tried first; the owner answered “Change it to notes, writing isn't necessary” (9 December). The page keeps its name, Field Notes, and the phone header keeps two rows.

**Drafts for the owner's review** (new wording, not taken from an earlier owner text): the line for Technology & Resource Assessment (“Know what a tool, resource or opportunity can do before you commit to it.”), the line for Information & Knowledge Systems (“Make critical knowledge usable by the people who need it.”), when to bring me in for Organizational & Community Capacity (“Teams disagree about what the problem is, or struggle to adapt and act on what they understand.”), and the five area descriptions.

**Left for step 5:** discovery by deliverable. The directive asks for it “through existing registries and links”; the deliverables themselves (the Claims work sample first) arrive in step 5, so the index arrives with them rather than as an empty one now.

## Still open

- **The glance test** (§12, task 1) for the new H1 and title: the test link is with the owner; no replies have been scored.
- **The candidate questionnaire.** The private registry rates “a candidate questionnaire” as résumé-tier (C-VH-16; Sami's own part to confirm). The Vote Huntsville case already lists it in its barriers table (“A candidate questionnaire, published”), published before the registry existed. 2b leaves the table as it was and doesn't add it to the new *Decision* infrastructure. The owner decides whether the row stays.
- **The “human in the lead” piece** (D4): drafted separately for the owner's approval; the case links to it only once it is approved.

## Sequence

Directive §10, each pull request based on the previous merged state; the owner merges each one:

1. Governance (this record).
2. 2a, evidence corrections.
3. 2b, professional presentation: this is where these decisions reach the site.
4. Discovery.
5. Supporting evidence and deliverables.
6. Integrated validation.
