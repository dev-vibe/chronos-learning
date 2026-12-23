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

1. **Use a fresh reader.** Start a separate agent or session that has seen none of the source, research, author conversation, intended answers or editorial review. Save the learner exports outside the repo. With no fresh reader, flag the gap to the owner. Never count an author reread as independent.
2. **Get the retelling before showing the checks.** For a new or rewritten story, send only the output of `npm run lesson:kid-read -- --lesson <lesson-id> --story-only`. It keeps the learner’s opening guess if present and omits graded prompts, hints, choices and hidden definitions. Ask:

   > Read this once as a 12-year-old who knows little about it. Without looking back, tell a friend in two or three sentences what happened and why it mattered. What stuck with you? Where did you first get lost or bored? Say if you had to guess.

   Save that response before the next turn. Compare the gist with the kid’s answer. Accept different wording and examples. A list that misses the connection, a made-up cause, or a retelling mostly about uncertainty calls for a fix even if the reader later aces the questions. See [historical significance](research.md#historical-significance-and-proportion). For a prompt-only retest of unchanged prose, go straight to step 3 and do not claim a new unaided retelling.
3. **Test the questions with the same reader.** Run `npm run lesson:kid-read -- --lesson <lesson-id>`. Give the ordinary export up to the choices and hints heading, then release the choices, hints and word boxes only after the reader restates the tasks. Preserve the first restatements. Use the relevant parts of this brief:

   > Before seeing choices or hints, say what each question asks in your own words. Would you know what to write? Say yes, sort of or no for each.
   >
   > Once you get the choices and hints, answer briefly and give your reason. Which words or instructions made you stop or reread? Which words did you need to tap?
   >
   > For each story heading, give its point in one sentence. What can you picture someone doing there? Name a detail and where you got it. Say if you had to guess.

   - A misread, “sort of” or “no” fails that question. A correct choice cannot rescue an unclear task. Answers need the right choice or a sincere on-target response grounded in this lesson. A judgment needs a reason, a new case needs the relevant idea applied.
   - Check the section points against Stage 8. Fix missing or mistaken points. Fix question, choice, hint and feedback flags. Fix prose flags or document a reason to keep the wording. Explain indispensable terms in the text.
   - On a first encounter, compare the picture with the blueprint. Look for a person doing something and a concrete detail traceable to the story. Revise a generic city, guessed costume or palace mistaken for ordinary life. Otherwise treat this as feedback. Inspect visuals separately in Learn.
4. **Test feedback independently.** If there are wrong choices, give a different fresh reader only the output of `npm run lesson:kid-read -- --lesson <lesson-id> --feedback`. Ask what each response tells them to do next. Each must point to a specific place and detail without giving the answer. This can run alongside the blind read on the same corrected version.
5. **Repeat only affected checks.** Escalate a misread or failed retelling under [targeted passes](targeted-passes.md), fix it, then use a new blind reader for the affected text. Retest changed feedback independently. Cap cold reads at three rounds; report remaining failures to Carlin rather than looping or claiming a pass.
6. **Record** in the research note's `Kid read` block (see the template): the reader's restatement and yes/sort of/no for each question, its section points, the initial retelling before checks when applicable, its flags, and what you changed. Keep the first report's question restatements word for word; summarize the rest.
7. **Re-run it** on any prompt whose wording changes later: after owner feedback at touchpoint 2, during Stage 15, or in a correction.

The kid read is a proxy for clarity, not evidence that the lesson suits children. Never describe it as a child test or as age-fit evidence (Stage 17). A real learner's confusion reported by the owner outranks it and is a reason to revise.

For an image-led lesson, keep the blind text read intact. Separately check the rendered page before opening hints or enlarging the object. Record what is visible on a phone, what a keyboard user can inspect, and whether the caption discloses the point too soon. Label a proxy read “independent editorial read” in reports. Record observed learner behavior only when a real learner took part.

## Stage 14B — Check the prototype and request owner approval

Before involving the owner, check the rendered prototype yourself against the questions below, using the Stage 14C kid read as evidence for Prompt fit, Cognitive load and Story. Record each finding in the research note as `pass`, `revise`, `blocking` or `not applicable`, with evidence from the page. Return to Stage 14A for every `blocking` finding before the handoff. Do not total points or let a strength offset a blocking weakness. This is the only quality review; it is not repeated later.

**Learner experience**

- **Mental model:** did the Stage 14C reader's retelling match the kid's answer (Stage 6A)? Can the learner state the essential question and durable understanding in plain words? Does every section contribute, with no causal step hidden in metadata, alt text or feedback?
- **Section points:** does each section orient within its first sentence or two, state its point plainly and positively, and keep only details that serve it? Did the Stage 14C reader say each point back? Does every word a point depends on get a plain explanation in the text, not only in a term definition?
- **Cumulative learning:** are Retrieve, Extend and Revisit real, and does the reasoning progression build from noticing toward explaining why?
- **Curiosity and stakes:** What would a learner most want to know here? Does the story face that question, give the best honest answer available and show how much changed for someone? If the most memorable true part vanished during editing, bring it back. Use a reader’s actual confusion to decide what needs simplifying.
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
