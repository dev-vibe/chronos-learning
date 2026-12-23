# Research and direction

Part of the [lesson creation runbook](../lesson-creation-runbook.md#operational-path). Use only for the current phase.

## Stage 0 — Establish the work boundary

Before research:

1. Confirm the parent journey, chapter, canonical learner position, curriculum prerequisites, production order, production dependencies, neighboring entries, and whether the lesson is required or optional. Do not confuse the operational production queue with learner-facing chronology.
2. Confirm whether a canonical lesson already covers the subject. Prefer reuse with new `JourneyEntry` framing over duplication.
3. Assign a stable ID using the existing convention, for example `lesson.writing.early-systems`.
4. Record any legacy aliases only after deciding that the old and new lesson are semantically equivalent.
5. Keep the lesson `draft` and non-completable until every publication gate passes.
6. Identify the accountable human product/editorial reviewer.
7. State what this increment will not build. Do not hide a platform redesign, new universal component system, or broad migration inside a lesson PR.

Start the [research record](authoring-templates.md#research-and-design-record) in `docs/research/`. Record the boundary once: owner, branch/PR, lesson ID, journey position, dependency evidence, any selection constraint and non-goals. Use the roster and queue. An issue link is optional.

## Stage 1 — Write the node proposal

Look back across the previous three to five lessons if available. Note a familiar voice, repeated kind of problem or final task only when it helps you decide how to tell this story. Keep the chronological connection even when you change the viewpoint.

Answer these before collecting facts:

- Why does this lesson deserve to exist as its own node?
- What historical change, problem, object, person, place, event, or question organizes it?
- What should a learner understand afterward that they would not understand from adjacent lessons?
- Why is it placed here in this journey?
- What knowledge is prerequisite?
- What later lesson will rely on it?
- What common misconception, myth, or oversimplification should it prevent?
- Does the proposed scope accidentally combine two lessons?

Write the following as a provisional research target. The essential question and durable understanding do not become the lesson's settled model until the Stage 3B research-direction checkpoint has been considered:

- **Essential question:** one genuine historical question, not a topic label, that a curious 12-year-old could ask in their own words (Stage 6A writes their version).
- **Durable understanding:** one sentence the learner should remember months later.
- **Three to five supporting understandings:** the minimum conceptual structure.
- **Evidence encounter:** the object, source, map, comparison, or dataset through which the learner will reason.
- **Scope boundary:** explicit dates, places, actors, and stopping point.
- **Non-goals:** interesting material that belongs elsewhere.

Reject or split the proposal when it is merely “everything about Ancient Egypt,” depends on a list of unrelated facts, repeats another node, or cannot name a coherent learner outcome.

### Historical significance and proportion

For a required World History lesson, explain why its subject belongs in the chronological story: what happened, what people accomplished or struggled to do, how the society worked, and what changed. Write this historical explanation before choosing a source exercise. A narrow object or dispute can carry the story only if it opens that larger understanding.

Evidence awareness supports the historical explanation. Repeated reminders that a source cannot prove everything do not constitute a lesson about a ruler, city or civilization. Do not organize a core lesson around a ruler's possible hypocrisy, present-day moral verdicts, or uncertainty about one administrative outcome unless that question is itself historically consequential and explicitly approved as the focus. Explain achievements, institutions, coercion and social differences in their historical setting, with emphasis proportional to their role in the subject.

At Stage 3B, include a plain sentence explaining why the subject matters historically. At Stage 14B, check what a learner could tell someone about the subject after reading. If the retelling consists mainly of cautions about evidence while omitting the defining development or achievement, mark the draft **blocking** and rewrite its argument before handoff.

### What would make someone keep reading?

Before narrowing the scope, ask what a curious reader would most want to hear about. Look for the person, mystery, discovery or reversal people remember about this subject. Investigate the strongest version that could be true. If the evidence leaves a live question, bring the reader into it. Tell them what happened, why people have proposed that explanation and where the trail runs out. Weigh explanations by their support. A famous story with no credible basis can be left out or explained as a later belief.

For a great upheaval, establish the scale and speed and what stopped working for real people. Show the loss before qualifying its reach. For instance, a kingdom can disappear within a lifetime while workshops across the sea stay busy. The second fact should make the first more interesting to explain.

### First encounters

Check the learner’s path before settling the scope. Is this the first sustained visit to a people or society? A dot on an earlier map, a passing mention or an optional journey the learner may never open does not count. On a return visit, recall something familiar and show what changed when that helps. A new region, period or community within a familiar civilization may deserve a fresh introduction. For a survey, choose the community the story actually follows.

On a first visit, give the learner a second thing to take away alongside the answer to the main question. What would they recognize about life in this particular place and time? Put a sentence in the node proposal and show where it fits in the existing decision card. Keep the same story, owner checkpoints and number of questions.

## Stage 2 — Plan the research

Before searching, write the questions that could change the explanation. Cover time and place, what changed and why, who benefited or bore costs, a memorable person or event and a primary source learners could examine. Flag sensitive treatment, vocabulary or rights constraints that could alter the story. Name the strongest plausible disproof and where to look for it. Include any queue-specific research condition.

For a first encounter, look for people at a human scale. Consider dress and hair, houses and streets, meals and work, children and households, differences of rank, shared beliefs, art and customs. These are leads. Choose the few that open up this story. Look beyond the best documented people, especially when a court or a burial supplies most of the evidence. Who made, carried, cooked or repaired something the story depends on?

Find a visual source early. Record whose experience it shows, where and when, and what remains uncertain. A carving can show the cut of one sleeve. A burial can tell us who was buried with an ornament. Neither establishes how everyone dressed. When evidence is thin, use a better supported activity or place, and document the limit in the note. Never fill gaps with a neighboring society or a later dynasty.

## Stage 3 — Gather sources in a deliberate order

Orient with a specialist synthesis. Trace the central explanation, dates and geography to the underlying object, text, excavation or study, then check later work for revisions. Find independent corroboration and at least one concrete evidence encounter. Follow important disagreements to their original evidence. Repeated descriptions of one find are not independent finds.

Stop when central support is adequate, additional sources repeat existing evidence and the contrary search below is documented. If a key link cannot be checked, narrow the wording, defer it or flag a blocker. Do not hide a missing independent check.

Wikipedia and search-result summaries may help discover terminology and references. They are not sufficient support for a material claim. A museum label is valuable but not automatically the last word. A single scholar’s interpretation is not “what historians believe.” Popular documentaries and unsourced educational sites are discovery leads, not claim authorities.

Classify sources by instructional role before spending equal effort on every lead:

- **Central supporting:** carries a central claim, chronology, attribution, key visual relationship or essential misconception correction. Closely read the relevant full passage, figure, data context or object record. Record exact page/figure/passage/object identifiers, the inference it supports, its limits and review identity. Abstracts or snippets are insufficient. If inaccessible, recover the evidence, narrow/defer the claim or record the unresolved dependency; do not claim close review.
- **Qualifying:** changes a central claim's confidence, limits or alternatives. Read the relevant material closely enough to support that qualification; give precise locations for material qualifications.
- **Discovery lead:** helps find evidence or scope the field. Record its citation/link, potential relevance and disposition briefly. It does not support learner claims until promoted and reviewed.

No source quota, equal-space requirement or institutional endorsement replaces these questions. Roles describe use in this lesson, not intrinsic prestige. The same source may support one claim and qualify another.

For central supporting and qualifying sources, record:

| Field | Required note |
| --- | --- |
| Stable source ID | Repository-safe ID |
| Full title, creator/publisher, URL | Enough to recover the source |
| Access date | ISO date |
| Source type and role | Primary object/text, corpus, excavation, scholarship, synthesis, visual reference; central supporting / qualifying / discovery lead |
| Exact location | Page, figure/panel, named passage, dataset section or object/accession record plus relevant description |
| Authority | Why this creator/institution is relevant |
| Claims supported | Claim IDs or research questions |
| Limits/bias | Date, perspective, selection, translation, institutional or evidentiary limits |
| Agreement | What other independent source corroborates it |
| Rights status | Research-only, public domain, open license, permission required, unresolved |
| Review status | Reviewed or further review required |

Open and read the relevant source itself. Do not cite a search snippet, AI summary, bibliography entry, or another article’s description as if it were the source.

### Weighing sources

Do not treat all citations as equal and do not turn source quality into a fake numeric score. Judge each source across these dimensions:

- **Directness:** does it present the object/data/text or summarize someone else?
- **Relevant expertise:** is the author/institution qualified for this specific claim and region/period?
- **Method transparency:** can the evidence, translation, excavation context, reasoning, and limits be inspected?
- **Proximity and context:** how close is it to the event, and what purposes or constraints shaped its creation?
- **Independence:** do several sources truly corroborate one another, or repeat one publication/tradition?
- **Scholarly currency:** has newer evidence materially changed an older interpretation?
- **Coverage:** which records survive and who made them, and which important, uncommon or overlooked parts of the story the usual accounts leave out?
- **Claim fit:** does the source support the exact learner-facing wording and strength of certainty?

When strong sources conflict, identify whether they disagree about evidence, translation, dating, definition, causal interpretation, or values. Narrow the claim if possible; otherwise represent the major interpretations proportionately and make the uncertainty part of the teaching. Never resolve disagreement by choosing the source with the cleanest prose.

## Stage 3A — Audit recent upsets and proposed revisions

Before deciding what the lesson will claim, conduct a dedicated challenge audit covering approximately the previous 50 years. Treat 50 years as the default discovery window, not a hard cutoff: include older proposals that remain influential, have received important new evidence, or have become newly testable through scanning, dating, computation, excavation, translation, experimental archaeology, or comparative analysis.

Search for material that could substantially revise any of the following:

- chronology or periodization;
- who made, occupied, inherited, modified, or claimed something;
- the character, continuity, organization, or technical ability of a society;
- purpose, function, scale, geography, environment, or construction sequence;
- causal explanations and assumptions about what was possible;
- the authenticity, translation, provenance, context, or interpretation of central evidence;
- the relationship between surviving material, later tradition, and modern reconstruction.

**Every lesson:** actively seek evidence against the inherited account and the emerging story. Check accepted revisions and serious alternatives through the most relevant channels, including local, Indigenous, descendant, ancient or transmitted accounts where they bear on the question. Reuse Stage 3 findings; do not repeat a search just to populate another heading.

**Expand where a change matters:** disputed dates, identity, provenance, translation, causal disagreement, sensitive depictions or a weak central source call for deeper investigation. Follow the evidence into specialist corpora, field reports, technical datasets, theses, preprints, independent analyses, claim-owner releases or replications as appropriate. These are routes, not a venue quota. Evaluate method, not affiliation or popularity. Apply any additional queue-specific requirement even if the rest is routine.

Comparative analysis is a legitimate hypothesis-generating form of evidence. Evaluate what is being compared, whether the cases and measurements are genuinely comparable, whether selection effects or circular assumptions are present, what alternative explanations fit, and what new observation the comparison predicts. Do not dismiss it merely because it does not itself provide excavation stratigraphy or a direct date; instead, state precisely which inferential link it supplies and which links remain missing.

Screen broadly, then assess instructional consequence. Use the full analysis below when a proposal could materially change the explanation, chronology, attribution, visual depiction, or a major misconception. Record peripheral proposals in a short table with their evidence lead, reason for deferral and trigger for reconsideration; do not write a full dossier for each. Popularity or unfamiliarity alone does not make a proposal central. Screen the inherited account with the same questions.

For each consequential challenge or revision, record:

| Field | Required analysis |
| --- | --- |
| Proposal and consequence | What changes if it is correct, and why is that material to the lesson? |
| Origin and current form | Who made the claim, when, and how has it changed or been repeated? |
| Evidence and provenance | What object, text, context, measurement, dataset, scan, comparison, or experiment supports it? Can the underlying material be inspected? |
| Method | How does the evidence become the conclusion? Are assumptions, processing, calibration, and uncertainty visible? |
| Corroboration and independence | Has another source, method, team, or evidence class reached a compatible result without copying the same origin? |
| Strongest countercase | What evidence or reasoning most seriously weakens it? Has the claimant answered that objection? |
| Discriminating test | What observation would distinguish this proposal from the strongest alternative? Has that test occurred? |
| Status | Direct observation, supported inference, plausible hypothesis, unverified claim, contradicted claim, or unresolved conflict—with a short explanation, never a numeric score. |
| Lesson consequence | Essential highlight, qualified comparison, Investigation/Story Arc depth, contextual note, or omit with a recorded reason. |

Actively look for asymmetric scrutiny. Do not demand perfect provenance, replication, or direct dating from a challenge while allowing the inherited account to rest on names, associations, stylistic attribution, later tradition, or untested assumptions. Apply the same claim-fit questions to every account and state when different evidence types answer different parts of the problem.

Record actual coverage in one short paragraph: window, terms, repositories and evidence trails used, strongest contrary result, inaccessible material and remaining limits. Explain a material gap. A negative finding needs a reviewable search record; do not list unsearched channels as checked.

## Stage 3B — Present the research-direction checkpoint

Before asking for direction, try retelling the history without the list of topics. Who faced what problem, what could they do, and what changed for someone else? For a comparison, what does seeing the second case change about the first? Let the evidence decide which question fits. A survey can trace a pattern without a single hero. Keep independent events distinct. Never supply a cause just to join them.

Lead the note and handoff with the same **one-screen decision card**. Give the owner one direction to approve or change.

- Open with the strongest real moment and the question it raises for a 12-year-old. Say in plain words what a learner could tell a friend afterward and why it matters historically. Combine those lines when they say the same thing.
- Give roughly three to five short, numbered beats. Each adds one discovery, choice, consequence or contrast. Put any useful visual alongside in a few words. Keep a strong extra example in the packet if removing it leaves the explanation intact. Treat legacy aliases as leads, never a coverage quota.
- Name a consequential trade-off or uncertainty if it could change the decision. Link the packet. Invite one explicit yes or a change by number. Accept ordinary language, including the older `all yes` and per-row replies. Resolve partial replies before proceeding. A request for another pass leaves the decision open.

These are provisional possibilities. Approval covers direction only. Keep research logistics, deferred examples, citations and unrelated housekeeping out of the card. Surface actual blockers separately.

The note itself is the packet. Link the ledger and challenge analysis rather than restating them. Add the provisional synthesis, why the subject matters historically, what competing explanations or missing tests would change, what belongs in a deeper journey, and any specific decision needed. Resolve or explicitly block on any pre-drafting condition.

Stop after sharing the decision card and linked packet (owner touchpoint 1). Share the actual analytical outcome, not merely a report that a search was performed. Do not begin Stage 4, settle the durable understanding, select claims for learner treatment, storyboard sections, draft prose or prompts, plan final media or a card, or build the Learn-shell prototype until the product owner has considered the findings and responded. Record that response and any requested follow-up research in the note. If an edit needs new evidence, extend the audit where it matters. Apply a clear owner instruction directly. Return to Stage 3B only if the findings change the central explanation in a way the owner has yet to consider or there is a genuine choice left open.
