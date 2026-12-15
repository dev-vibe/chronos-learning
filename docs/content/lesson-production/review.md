# Prototype and review

Part of the [lesson creation runbook](../lesson-creation-runbook.md#operational-path). Use only for the current phase.

## Stage 14 — Write the research and editorial note

Use the existing note. Check that another editor can recover the accepted direction, reasoning, precise support, exceptions and outstanding risks. Append the [prototype review block](authoring-templates.md#prototype-review-record) as evidence arrives. Do not produce a second summary or fill in final media verdicts before the assets exist.

## Stage 14A — Build the unpublished Learn-shell prototype

Turn the storyboard into a complete typed `Lesson` with real learner-facing prose, stable sections, and working understanding prompts. Render it through the same Learn shell used by published lessons; do not create a parallel prototype renderer.

The prototype must:

- remain `status: "draft"`, unpublished, and non-completable outside development preview mode;
- be reachable through its intended journey position in preview mode so the rail, transition, and next action can be judged;
- use the real section and module types, not a slide deck, wireframe, or prose outline;
- contain the full intended reading experience and sincere-attempt prompts rather than lorem ipsum or synopsis copy;
- show section-linked media intentions as development-only review annotations when final media does not yet exist;
- include usable placeholder alternatives or accessible descriptions without implying that unreviewed media is final;
- avoid final asset generation/acquisition, publication, unlocks, approval-state changes, and hosted production changes.

Register the draft review in `content/prototype-reviews/` and its index with product approval pending. Run `npm run lesson:gate -- --lesson <lesson-id> --note <path> --gate prototype` and `npm run lesson:check-questions -- --lesson <lesson-id>` before readers. Resolve errors and fix or justify question flags. Reuse current results for unchanged inputs. Open `npm run lesson:preview -- --lesson <lesson-id>` and inspect desktop/mobile and light/dark in the real shell. Missing commands block handoff.

## Stage 14D — Targeted passes (before the kid read)

Use the [combined editorial review and escalation rules](targeted-passes.md). The pilot normally needs three different readers across 14D and 14C: one editor covering all four concerns, one blind reader, one feedback reader. Correct the draft before the blind read. Never give that reader the editor's findings or intended answers. Missing independent coverage stays pending; do not self-certify.

## Stage 14C — Kid read (a fresh reader tries the lesson cold)

Run this after Stage 14A and before Stage 14B. (It is lettered C so existing stage numbers stay stable.) The author cannot judge whether their own words are clear: they already know what they meant, and words such as “clue”, “the evidence” or “the arrangement” feel obvious from inside the research. A reader who has never seen the research is the only fair test.

1. **Start a separate agent** (a subagent, a new session, or another model) that has not seen the research note, this runbook, the conversation or the lesson source file. If no separate agent is available, say so in the owner packet; do not run the kid read yourself and call it independent. Give the reader only what the learner sees: run `npm run lesson:kid-read -- --lesson <lesson-id>` and save the output to a file outside the repository for it to open. The output leaves out IDs, `purpose`, alt text, feedback and explanations, and prints each question's choices and hint at the end, because in the app the hint stays hidden until the learner opens it.
2. **Brief it with exactly this:**

   > You are a 12-year-old doing this history lesson because you were told to. You are not a big reader and you know almost nothing about the topic. Read the lesson once, from top to bottom, without going back. The word definitions printed at the end are what you would see if you tapped a highlighted word; read the lesson without them first. Then:
   > 1. For each question, before you look at its choices or its hint, say in your own words what it is asking you to do. Then say whether you would know what to write: yes, sort of, or no.
   > 2. Now look at the choices and the hint, and answer the way a 12-year-old would, in one or two sentences. For a multiple-choice question, say which choice you pick and why.
   > 3. List every word, phrase or sentence in the lesson or the questions that you would stumble on, have to read twice, or not understand, and say why. Mark any word you would have needed to tap to follow what was going on. Be especially picky about the questions: flag any word that points at something you would have to guess (which one? a clue to what?).
   > 4. For each section heading, say in one sentence the main thing that section wanted you to understand. If you can't tell, say so.
   > 5. In two or three sentences, tell a friend what the lesson was about.
   > 6. Name the part you would still remember next week, and the part that felt boring or confusing.
   > 7. Picture yourself there. What can you see someone doing? What do you notice about the people, what they wear or the place around them? Which part of the lesson gave you that picture? Say if you had to guess.
   > Be blunt. Confusing writing is the writer's fault, not yours.
3. **Score it against Stage 6A:**
   - (1) must match what each check intends, with “yes, I'd know what to write”. If the reader misreads the task or says “sort of” or “no”, the question fails, however correct its words.
   - (2) must reach the right choice, or a sincere answer on target, using only the lesson. For the big question, the reader takes a side and gives a reason that comes from the lesson; if they can only shrug, or answer without the lesson, the lesson has not given them enough to argue with. A capable model often reaches the right answer even through a bad question, so a right answer alone proves little: weigh (1) and the flags in (3) more heavily.
   - (4) must roughly match each section's Point (Stage 8). A section whose point the reader cannot say, or says wrongly, is revised (see **Point-first sections**).
   - (5) must roughly match the kid's answer. If it is mostly about what the evidence cannot show, or misses the main thing that happened, the lesson fails [Historical significance and proportion](research.md#historical-significance-and-proportion).
   - (7) On a first encounter, compare the reader’s picture with the blueprint. Look for a person doing something and a concrete detail they can trace to the lesson. A generic ancient city, a guessed costume or a palace taken to represent every household calls for revision. Clothing is only one possible detail. Judge the text export on what it actually includes and inspect the pictures in Learn separately. On other lessons use this as feedback only.
   - Every flag on a question, hint, choice or feedback is fixed. Flags in the prose are fixed, or kept with a written reason. A word the reader needed to tap to follow a section's point gets a plain explanation in the sentence.
4. **Test feedback independently.** If there are wrong choices, give a different fresh reader only the output of `npm run lesson:kid-read -- --lesson <lesson-id> --feedback`. Ask what each response tells them to do next. Each must point to a specific place and detail without giving the answer. This can run alongside the blind read on the same corrected version.
5. **Repeat only affected checks.** Escalate a misread or failed retelling under [targeted passes](targeted-passes.md), fix it, then use a new blind reader for the affected text. Retest changed feedback independently. Cap cold reads at three rounds; report remaining failures to Carlin rather than looping or claiming a pass.
6. **Record** in the research note's `Kid read` block (see the template): the reader's restatement and yes/sort of/no for each question, its section points, its retelling, its flags, and what you changed. Keep the first report's question restatements word for word; summarize the rest.
7. **Re-run it** on any prompt whose wording changes later: after owner feedback at touchpoint 2, during Stage 15, or in a correction.

The kid read is a proxy for clarity, not evidence that the lesson suits children. Never describe it as a child test or as age-fit evidence (Stage 17). A real learner's confusion reported by the owner outranks it and is a reason to revise.

## Stage 14B — Check the prototype and request owner approval

Before involving the owner, check the rendered prototype yourself against the questions below, using the Stage 14C kid read as evidence for Prompt fit, Cognitive load and Story. Record each finding in the research note as `pass`, `revise`, `blocking` or `not applicable`, with evidence from the page. Return to Stage 14A for every `blocking` finding before the handoff. Do not total points or let a strength offset a blocking weakness. This is the only quality review; it is not repeated later.

**Learner experience**

- **Mental model:** did the Stage 14C reader's retelling match the kid's answer (Stage 6A)? Can the learner state the essential question and durable understanding in plain words? Does every section contribute, with no causal step hidden in metadata, alt text or feedback?
- **Section points:** does each section orient within its first sentence or two, state its point plainly and positively, and keep only details that serve it? Did the Stage 14C reader say each point back? Does every word a point depends on get a plain explanation in the text, not only in a term definition?
- **Cumulative learning:** are Retrieve, Extend and Revisit real, and does the reasoning progression build from noticing toward explaining why?
- **Momentum:** does the opening create a problem worth following, and does each section answer or complicate the last? Does the ending resolve the question without pretending history is finished or inevitable?
- **Cognitive load:** only indispensable vocabulary, defined where needed; one teaching job per section; no overloaded sentences, date piles, unexplained names or rapid place changes at real layout sizes.
- **Headings:** plain words a skimming 12-year-old understands. A metaphor, riddle or punchline heading is `revise` or `blocking`.
- **Prompt fit:** did the Stage 14C reader say what each prompt asks, correctly, after one read? Each prompt is one real question (not “which conclusion/statement is best supported”), asked positively in the lesson's own everyday words, naming the actual thing rather than a label such as “a clue” or “the evidence”, and saying what the learner is trying to figure out. Written prompts show the answer's size and a sentence starter. Every option has feedback, the prompt has a plain hint, and the options show no wording tells (Stage 12). Is the multiple-choice check the kid's question (Stage 6A) or a step toward it, and is the written question the big question or, where there is none, a new case for the lesson's idea?
- **Evidence reasoning:** a concrete source, object, map or comparison to reason from; observation, inference, reconstruction and uncertainty distinguished at the point of use; prompts answerable from the lesson; feedback points back to a named place in the lesson. No stock eyebrows, and no box or heading about what the evidence can and cannot show.
- **Proportionality:** emphasis and certainty match the evidence; no monocausal, deterministic or civilization-ranking story; people have specificity and agency; sensitive material is truthful and proportionate.
- **First encounter:** If this were the learner’s only visit, could they describe a distinctive part of life here, including someone beyond the central figure where evidence permits? Check the independent response and the actual mobile and desktop view. Verify whose experience is depicted. Record the example or revise it. Mark N/A for a return visit or a lesson without a focal society.
- **Visual value:** every visual answers a named learner question at its exact position and has an accessible equivalent. Maps anchor the subject to recognizable wider geography at embedded size.
- **Meaning:** what is the lesson's big question (Stage 6A)? Does it grow out of a moment the lesson tells plainly? Is the learner asked it once, with what they need to argue either side, without the lesson answering for them or telling them how to feel? `none` needs a written reason.
- **Story:** name the two or three moments a 13-year-old would retell. Is there a story spine? Does each main person have something at stake that the lesson says, without the lesson guessing at motives? Does any section read as a flat list of facts? Is the voice vivid and direct without being goofy or preachy?
- **Next action:** the learner always knows what to read, inspect, answer or do; optional journeys stay subordinate and outside progress; sincere attempts unlock explicit completion; the post-completion action continues the journey.

**Integrity**

- **Research:** every material claim is supported at its exact wording; central support is close-reviewed with precise locators.
- **Rights, media and accessibility:** rights and provenance recorded; reference-to-final fidelity preserved; semantic headings, keyboard and focus, WCAG 2.2 AA contrast, reflow, reduced motion, alt text and captions.
- **Technical:** stable IDs, valid section and prompt configuration, resolving claim/source references; scrolling never completes a lesson; completion and card acquisition are idempotent.

Confirm checks and rendered findings cover the version being handed off. Keep product review `pending`, commit, push and update the **existing** draft PR. For a legacy branch without one, open it now. Link the note, review findings and authored prompts at this commit. Use `lesson:kid-read --feedback` output for comparison and the module for explanations; do not transcribe prompts into another checklist.

**Owner touchpoint 2:** send the [direct prototype link](../lesson-creation-runbook.md#preview-link-handoff-contract), a short description of what changed from the accepted direction, recommended/required media and card commitments, any unresolved uncertainty or reader failures, and only the decisions Carlin needs to make. Link the full record. State that approval authorizes final assets and publication.

Stop there. The owner inspects the prototype, not only the packet. Only Carlin's explicit response sets product review to `approved`. Record requested changes and return to Stage 14A. Approval covers final media and publication: continue through Stages 15–18 without asking again.
