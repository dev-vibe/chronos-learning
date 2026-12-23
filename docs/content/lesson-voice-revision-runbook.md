# Chronos lesson revision runbook

Use this for an already-published lesson. A revision changes how the lesson is told and checked, not what it teaches. For a single named part, audit and change only that part. A prompt-only replacement follows the [prompt revision runbook](prompt-revision-runbook.md) directly.

## When to use it

Use this runbook for any request to revise a published lesson: “Revise the Akkad lesson”, “Redo the Akkad lesson”, “Revise the next old lesson”, “Improve the Akkad prompt”, “Refresh the Akkad card”. The owner does not need to say which parts to change; the audit in Step 1 decides. A request that names one part (“improve the X prompt”) does only that part.

Stop and tell the owner instead if the lesson needs a change to the durable understanding, central claims or their certainty, a prompt's teaching job, adding or removing a prompt (except the prompt fixes below), completion rules, the card's subject or adding or removing a card, the teaching job of an existing image, or journey position. Those are material revisions and follow the creation runbook. Do not fold one into a revision.

**Restructure.** Keep every teaching job and the same historical meaning. Repetition can go. The material changes above still follow the creation runbook.

- If the question and sequence of teaching jobs stay the same, merge overlapping sections or split an overloaded one in the draft. Show the before and after in the final owner review. If a split would interrupt a learner’s progress or the impact is unclear, check the outline first.
- Before narrowing a two-part essential question to one kid’s question, reordering teaching jobs or moving a job to a different part of the story, get an explicit yes to the old and new question and the ordered section points. Keep the other part as setup. Respect any request to see the outline first.

Record the outline and any required permission under `## Voice revision`. Keep IDs for retained sections. A merge keeps the ID whose job it mainly carries. A new section gets a new ID. Search tests for retired IDs and check progress in `normalizeLearnState` in `src/learn/progress.ts`. It drops missing IDs. A new section can appear unread, and a merged section can look explored to someone who saw only part. Report these effects. Never reset a pass, card or finished lesson.

Three prompt fixes are not material, so a revision makes them through the [prompt revision runbook](prompt-revision-runbook.md):

- **Split** a two-part prompt into separate prompts of one question each. If that would pass three required prompts, keep the more important part as one prompt and drop the other.
- **Refocus** a prompt that quizzes an evidence limit (“what is one question researchers are still trying to answer?”, “what can this not prove?”) onto the lesson's kid's question (creation runbook Stage 6A).
- **Ask the big question.** Replace the written prompt with the lesson's big question (creation runbook Stage 6A), answered with a reason from the lesson, when the lesson has one and the written prompt does not already ask it.

Name each one in the owner packet.

**Adding a guess before reading** (creation runbook Stage 9, `guess`) to an existing lesson's opening is a revision, not a material change, because it is not a check: it is never graded and never counts toward the required prompts, finishing or passing. Turn the opening's question into the guess, take any “make a guess” request out of the prose, and point `payoffModuleId` at the paragraph that answers it; then run `npm run content:fingerprints`. If no paragraph answers the opening question, that is the revision to make first. Name it in the owner packet.

## Invocation

A request such as “Revise the Akkad lesson” or “Revise the next old lesson” is a complete instruction.

1. Fetch `dev-vibe/chronos-learning` and check local and remote revision branches and open PRs. Resume the matching revision before creating `revise/<lesson-slug>` from latest `main`. Do not start duplicate work or replace an existing branch.
2. Revise the lesson the owner names. For “the next one”, resume an unfinished full revision first; otherwise take the first published lesson in `content/journeys/world-history.ts` order whose research note has no `## Voice revision` section recording the current revision standard (below).
3. One lesson per branch and PR, one final owner check for all changes. No Linear or queue change. The note and PR are the record. Use the outline rule above when the question, sequence or progress impact warrants it.

**Owner-requested exception.** When the owner explicitly requests an era or journey pass, review the sequence together. Use one branch, a linked review index and one record per lesson in a shared note. Keep production work already in review separate and link its PR. Mark future entries as plans. No Linear or queue change. Follow the outline rule above.

### Read the journey in order

Read three openings together. Vary what the reader gets to do. They might follow a traveler, test a claim or decide what someone could afford to lose. Begin with a concrete detail the lesson can pay off. Put orientation where it helps, before the opening if the map is necessary to understand it. Anchor each memory question to the lesson that actually teaches the answer. Link the stories without implying that one society caused the next.

Check the first screen at phone width. Give the reader a person, object or place worth looking closely at. Keep the map with its geographic job. For a reconstruction, check the human action as well as the costume. Could a crew get from the road into the water and out the other side? Can you tell who is doing each job? Label what was invented. Check that the picture leaves a real question for the learner.

Keep a separate reader and evidence decision for each lesson. A shared review does not waive prompt identity, media provenance, independent reading, accessibility or the owner’s final check. Give the owner direct audit links to each playable stop. A gallery belongs in the preview, outside the learning interface.

**Current revision standard: 2026-11-11 (the big question, stakes without motives, restructure; on top of 2026-11-01: point-first sections, lesson terms, name budget, targeted passes).** Every revision writes `Standard: <date>` as the first line of its `## Voice revision` section. When the voice, prompt or card rules change enough that earlier revisions fall short, the PR that changes them bumps this date, and lessons revised under an older standard (or with no `Standard:` line) become eligible for “the next one” again, in journey order. A lesson revised under an older standard keeps its old `## Voice revision` section; the new revision adds another above it.

## Read

- [Shared rules](lesson-creation-runbook.md#non-negotiable-product-rules) and only relevant parts of [authoring](lesson-production/authoring.md) (6A–11), [prompts](lesson-production/prompts.md) and [review](lesson-production/review.md) (14D/C/B). No creation queue claim, draft gate or publication cutover.
- The lesson module `content/lessons/<slug>.ts` (and `<slug>-media.ts` if present), including its prompts and card.
- The lesson's research note, especially the claim ledger (`later-tradition` claims), the content triage's Enrichment, Deferred and Rejected items, the source ledger, the image lifecycle captions and the card facts. Colorful material cut from the first version usually lives there.

## Step 1 — Audit the lesson and choose the work

Add a `## Voice revision` section to the research note (the heading stays for every revision so “the next one” keeps working).

**First, write the kid's question and kid's answer** under creation runbook Stage 6A (plain words first, then check them against the claim ledger), if the note does not already have a `## Kid's question` section. This restates the existing essential question and durable understanding in a kid's words; it does not change what the lesson teaches. If you cannot write a kid's answer that is about what happened (not about what the evidence cannot show), say so to the owner: the lesson may need a material revision.

**Check the story before polishing sentences.** On a full revision, compare what a learner could retell with the intended answer. If the story goes from a problem to a result without explaining how, restore the missing step first. If readers remember only a striking side story, move it, trim it or connect it to the point. If the explanation works, leave it alone. Preserve details that make a place or a person recognizable.

**Then write the big question** (creation runbook Stage 6A): the one question this history raises that people still argue about, from a specific moment in the lesson, or `none` and why. In that case use the Stage 12 new case option within the existing prompt’s teaching job. If the lesson tells that moment only in abstract words, or not at all, bringing it out is part of the revision.

**Check for a [first encounter](lesson-production/research.md#first-encounters).** On a full revision, ask what the reader can picture about life here and whose perspective is missing. Record the intended impression and evidence in the revision note. Weave it into the existing story with [a concrete moment](lesson-production/authoring.md#bringing-a-community-into-the-story) and an inspectable detail where possible. Use the existing image and restructure rules below. Keep a narrowly requested edit within its scope.

**Next, write each section's point** (creation runbook, [Point-first sections](lesson-creation-runbook.md#point-first-sections)): one sentence a kid could repeat, restating what the section already teaches. This does not change the section's teaching job.

**Audit the existing text once.** Run `npm run lesson:check-questions -- --lesson <lesson-id>` and inspect the current lesson against the criteria below. If the problem is unclear, use a blind read (Stage 14C steps 1–3) to diagnose it. Save the independent editorial, cold and feedback reviews for the revised text. Do not run two complete rounds on a known rewrite.

Then audit three parts.

**Telling.** Record the sections that need work and why. Group repeated problems. Look for runs of short same-length sentences, hedging repeated in every sentence, moralizing asides, an announced question instead of an opening moment, a summary ending, a general sentence where a specific detail exists, methods jargon, research-note words, abstract nouns hiding who did what (arrangement, connection, tie, role), refutations of ideas the learner never had (“This does not mean…”, “X, not Y”), or a reminder of what is unknown at the end of every section, a box, section or heading that lists what the evidence can and cannot show, or a stock eyebrow that names a method instead of what the box holds. Check each section against its point: no clear point, or one left implied or stated as a correction; an opening that leans on an earlier section or a metaphor; a paragraph whose link to the point is unclear; details that do not serve the point; a word the point depends on that the text leaves to a term definition. Add every prose flag from the kid read. For the whole lesson, record the current story spine (or `none`), the current memorable moments (or `none`), and whether the opening and ending land.

**Prompts.** For each prompt, against Stage 12, the kid's question and the kid read: did the reader say correctly what it asks after one read? Is it one real question (not “which conclusion/statement is best supported”, no numbered parts), asked positively in the lesson's everyday words, naming the actual thing instead of a label (“a clue”, “this find”, “the evidence”), and saying what the learner is trying to figure out? Does it check part of the kid's answer, or quiz an evidence limit? Does every multiple-choice prompt have a `bestOptionId`, a plain hint and feedback on every option, with no wording tells in the options (the longest or only hedged best answer, absolute words only in the wrong ones, a joke option, a double-barreled best answer)? Are the hint, feedback and explanation in plain words too? For a written prompt, does it show the answer's size and a sentence starter, and can you write a two-sentence 12-year-old answer using only the lesson's words? Record one verdict per prompt:

- `keep`;
- `text` (explanation, feedback, hint or option order only, same ID: fix it in Step 3; adding a missing hint or missing option feedback is `text`);
- `replace` (question, options, best answer or answer logic, including a question that fails any of the checks above: follow the [prompt revision runbook](prompt-revision-runbook.md) in this PR).

**Card.** Does the card still match the revised lesson? Are its facts, reveal text and art (Stage 11: the lesson's most striking image of the subject) as good as the lesson now allows? Record `keep` or `refresh` and what would change.

Then do the work the audit calls for. If the telling is already strong, say so and skip to the parts that need work.

A request that names one part skips the audit of the others and records its work in that part's own section instead of `## Voice revision`: `## Prompt revision` (by the prompt revision runbook) or `## Card revision`, so the lesson still counts for “the next one”.

## Step 2 — Find the story material

Look in this order and stop when you have enough:

1. The research note (see **Read** above).
2. The lesson's existing central sources, close-read for specific details: object records, translated inscriptions, excavation reports, museum descriptions.
3. Targeted new research for one specific story, such as a legend, the story of a find, or a short quotable line. Do not reopen broad research or the challenge audit.

Look for pictures as well as words. When a memorable moment centers on an object, place or scene the learner would want to see, find an image for it (see **Step 3 — Add images**).

Choose a **story spine** (the person, object, place or puzzle the lesson follows from start to end, where the evidence allows) and **two to four memorable moments** (true, specific details or stories a 13-year-old would retell). Legends and later retellings are welcome when labeled as what they are.

Every new fact the learner will read needs a claim with kind, certainty and a registered source, in both the lesson module and the note's claim ledger. Close-review anything the explanation leans on and record a precise locator. A decorative detail is still a claim. If a detail cannot be supported, leave it out and list it in the handoff.

## Step 3 — Rewrite

**What may change:** prose `body` text; `knowledge` body and item text; evidence and scene captions and hotspot text; prompt explanation, option feedback and hint text, and option order; journey transition and bridge text; the lesson's `masthead`, `significance`, `learningOutcome` and hero caption, when they use research words or no longer match the lesson (the title stays unless the owner asks); a section's `purpose` wording, when it steers the prose toward limits (“then name its limits”), rewritten positively with the same teaching job; the lesson's `terms` (add, remove or reword terms and their `[[ ]]` marks; keep existing term IDs, follow the term rules in Stage 9 of the [creation runbook](lesson-creation-runbook.md#lesson-terms), and cite every definition); the card's reveal text, facts (accurate and sourced) and art; and new images, each with the module that carries it (see **Add images** below).

**What stays:**

- every existing ID: lesson, section, module, claim, source, prompt, option, card and media (new claims, sources, modules and media get new IDs; a prompt marked `replace` gets its new ID from the prompt revision runbook);
- all teaching jobs, with changes to their grouping or sequence governed by **Restructure** above;
- every prompt's question, options, best answer, required flag and minimum length, which is what its ID stands for ([policy](../architecture/prompt-changes.md)), unless the audit marked it `replace`;
- the card's subject, category, class and `unlockLessonId`;
- existing media assets and their teaching jobs, and completion behavior.

**Add images** where they help the story. Adding an image is expected in a revision, not a material change. For each one:

- choose the method and source under the creation runbook's Stage 10 (licensed originals first; a reconstruction is labelled as one), and clear the rights under [media publishing](../architecture/media-publishing.md);
- carry it in a new `evidence`, `scene` or `historical-map` module inside the section whose story it serves, placed where the learner needs to see it; do not add a section;
- give it alt text, a depiction label, a rights label and sources, and add its claims like any other new fact;
- add a Required image lifecycle record for it to the research note;
- run `media:add`, `media:build` and `media:verify`, and commit the catalog, manifest and optimized rollback copy.

Replacing or removing an existing image is still a material revision; report the problem instead.

**Prompts** marked `text` change here under the same ID. For each prompt marked `replace`, follow steps 1–6 of the [prompt revision runbook](prompt-revision-runbook.md) against the revised lesson, in this branch. A split adds a `prompt` module for each new prompt in the same section, where the old one stood.

**The card**, if marked `refresh`: rewrite the reveal text in the lesson's voice, update facts so each is true, sourced and worth remembering (three to five), and choose the art under Stage 11. The art may be any image the lesson uses, including one added above; keep `depictionLabel` true to it. Learners who already own the card see the new version; nothing is taken away.

**Headings** stay unless they break the Stage 8 heading rules; in that case, rename in plain words and keep the section ID.

**Boxes of limits go.** A `knowledge` module, heading or section that lists what the evidence can and cannot show (“What we can know”, “Limits”, “It can show / It cannot prove alone”, “The open question”) is removed or rewritten in a revision: say what is still unknown once, in prose, where it matters (creation runbook Stage 8, item 7). Removing such a module is part of the revision, not a material change. Search `tests/` for its module ID first, and never remove a prompt module. Stock eyebrows reused from other lessons (“What you can see”, “Who did the work”, “Place & landscape”) are rewritten to say what the box holds, or dropped.

**Length** has no fixed limit; a flat lesson may need to grow and a padded one to shrink. The story replaces flat text; it does not pile on top of it. Keep a sentence only if it carries the story or the teaching, and keep the lesson one focused sitting rather than a chapter (Stage 7 pacing heuristics; Stage 14B Cognitive load). Record the before and after word counts in the research note so the owner can see the change.

**Voice:** apply the Stage 7 story tools and voice rules. Aim for sentence variety and concrete words, not shorter sentences everywhere. Keep each module's `claimIds` and `sourceIds` covering what the module now says, and add new claim IDs where new facts appear.

## Step 4 — Check

Trace each changed fact or clue through the rendered object, checks, retry messages, parent guidance, card and any nearby lesson that relies on it. Treat an incorrect fact as a correction and a hidden control as a UI defect. Preserve stable IDs for retained work. Record any older question still in use and the impact of a future replacement.

1. For revised lesson text or prompts, run `npm run lesson:check-questions -- --lesson <lesson-id>` on the finished version, then [14D and 14C](lesson-production/review.md#stage-14d--targeted-passes-before-the-kid-read) with fresh readers and the same escalation rules and three-round limit. One review covers all revised prompts. Record findings in the applicable note section. For card-only changes check the rendered card, art, sources and unlock behavior; do not retest unchanged lesson prose.
2. Re-run the Stage 14B review questions on the changed sections, including the first encounter check and the reader’s description of life there when applicable. Focus on Section points, Prompt fit, Story, Evidence reasoning, Proportionality, Cognitive load and Headings, plus Visual value and Rights, media and accessibility for any image you added. Re-read every prompt against the revised text: each option, best answer and piece of feedback must still be supported by the lesson. Record the findings in the `## Voice revision` section. Fix anything `blocking`.
3. Run `npm run validate:content` and `npm test` (the full suite: `test:domain` skips `tests/learn`, which renders lessons and pins lesson text). If a test pins old text that you changed on purpose, update that expectation in the same PR. Never edit a test to hide an ID or behavior change.
4. Do not run lesson gates (they apply to drafts) or write a migration (prose and media are not stored in the database). CI runs the full suite and build.
5. For new images, follow [lesson releases](../architecture/media-publishing.md#lesson-releases) before merge. Publish every added approved image to Vercel Blob, commit the receipt and run `npm run assets -- check`. Record the provider and verification results in the revision note. If trusted access is unavailable, give the exact pending scoped commands in the existing handoff. A working fallback does not prove remote verification.

## Step 5 — Owner review (the only touchpoint)

Push, open or update the PR and let CI run. Send the [direct preview](lesson-creation-runbook.md#preview-link-handoff-contract) (`/audit?on&next=%2Flearn%2F<lesson-id>`), a short summary of material changes, any residual reader or evidence concerns and the decision needed. Surface prompt replacements and learner impact explicitly. Link the commit diff and note for comparisons, sources, image rights, any changed outline, prompt and card decisions and independent findings. Do not transcribe unchanged text or request separate sign-offs.

The owner reads the lesson on the preview. If they ask for changes, revise and send the link again.

## Step 6 — Finish in the same PR

After the owner approves, make the PR's final commit: complete the `## Voice revision` section with the standard, the date, PR link, story spine, memorable moments, added claims and images, prompt and card changes, and the owner's approval. Merge when CI is green. Merging puts the revision live. There is no post-merge check and no follow-up PR.
