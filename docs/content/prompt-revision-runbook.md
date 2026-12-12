# Chronos prompt revision runbook

Replace a published understanding prompt without changing what the lesson teaches. Follow the [prompt-change policy](../architecture/prompt-changes.md). Use the [lesson revision runbook](lesson-voice-revision-runbook.md) for wider edits.

## When to use it

Use this runbook for any published prompt, required or optional, whose identity would change. A prompt's identity is its lesson, kind, question text, options (ids and labels), `bestOptionId`, `required` flag and `minimumResponseLength`. It is usually reached from a lesson revision (“revise the X lesson”) or a request such as “improve the X prompt” or “this question is too generic”.

It applies when the new prompt keeps the old one's teaching job: it still checks the same part of the durable understanding, and the lesson still has one to three required prompts. Three fixes also count as keeping the teaching job: splitting a two-part prompt into one-question prompts, refocusing a prompt that quizzes an evidence limit onto the lesson's kid's question, and replacing the written prompt with the lesson's big question (creation runbook Stage 6A) (see the [lesson revision runbook](lesson-voice-revision-runbook.md#when-to-use-it)). The new prompt may change its question, options, best answer, kind (multiple choice or written), required flag or minimum length.

Do not use it for:

- **a change to the durable understanding or a prompt's teaching job, or adding or removing a prompt** (other than the three fixes above). Those are material revisions and follow the creation runbook. Stop and tell the owner.
- **text-only changes to explanation, option feedback, hint or option order**, including adding a missing hint or missing option feedback. Those keep the ID. Make them in a [lesson revision](lesson-voice-revision-runbook.md) or a [correction](lesson-creation-runbook.md#corrections-after-release).

## Invocation

1. **Inside a lesson revision:** use its branch, checks and single owner packet. Draft and replace each affected prompt, then batch fingerprinting, checks and review on the finished lesson. Record the changes once.
2. **On its own:** fetch `dev-vibe/chronos-learning`. Check local and remote branches and open PRs; resume a matching revision, otherwise create `revise/<lesson-slug>` from latest `main`. One lesson per PR; no Linear or queue change.

## Read

- [Stage 12](lesson-production/prompts.md), and [Stage 6A](lesson-production/authoring.md#stage-6a--write-the-kids-question-and-draft-the-checks) only if the note lacks the kid's question and answer.
- The lesson module `content/lessons/<slug>.ts`: the prompt, the sections it draws on, and its `evidenceModuleIds`.
- The lesson's research note: the durable understanding, the learning blueprint and the claim ledger.

## Steps

1. **Draft** the new prompt under Stage 12, from the lesson's kid's question and kid's answer (Stage 6A; write them first if the note has none), plain words first and then checked against the claim ledger: one real question a 12-year-old can follow after one read, asked positively in the lesson's everyday words, naming the actual thing rather than a label such as “a clue” or “the evidence”, and saying what the learner is trying to figure out; plausible wrong options that reveal real misconceptions and show no wording tells; a `bestOptionId` for multiple choice; a plain hint (a sentence starter for a written prompt); feedback on every option; and an explanation. For a written prompt, write a two-sentence 12-year-old answer using only the lesson's words; if you cannot, redraft. For a split, draft each new prompt this way.
2. **Check support.** Map each option, best answer and piece of feedback to the supporting section or module. Rewrite anything requiring an untaught fact. In a standalone revision the lesson text stays unchanged. Check that neither the options alone nor wrong-answer feedback gives away the answer.
3. **Replace the prompt.** Give it a new, descriptive prompt ID and new option IDs (a split gets one new ID per new prompt and one `prompt` module each, in the old module's place), and never reuse a retired ID (retired IDs are marked in `content/published-prompt-fingerprints.json`). Replace the old prompt in the lesson's `promptIds`, in its `prompt` module (`promptId`) and in the prompts array, and delete the old prompt. Search `tests/` for the old prompt and option IDs and point each reference at the new ones.
4. **Check the actual replacement.** Once all edits are in the module, run `npm run lesson:check-questions -- --lesson <lesson-id>` and the [Stage 14C blind read and separate feedback check](lesson-production/review.md#stage-14c--kid-read-a-fresh-reader-tries-the-lesson-cold). Apply the same escalation and three-round limit. Inside a larger revision its Step 4 covers these checks instead.
5. **Record fingerprints and validate:** run `npm run content:fingerprints` after final wording, before `npm run validate:content` and `npm test`. Confirm new IDs added and old ones retired. Inside a larger revision, fingerprint before its Step 4 validation and reuse those results. Never edit a test to hide an ID or behavior change. No migration or draft gates.
6. **Record it** in the research note under `## Prompt revision` (add a dated entry if the section exists): the old and new IDs, why the prompt changed, the support map from step 2 and the final kid read report.
7. **Open or update one PR** and let CI run (standalone only).
8. **Owner check** (the only touchpoint), below.
9. **Finish in the same PR.** After approval, the final commit adds the date, PR link and the owner's approval to the `## Prompt revision` entry. Merge when CI is green. Merging publishes the new prompt; there is no database step, post-merge check or follow-up PR.

## Owner check

Send the [direct preview](lesson-creation-runbook.md#preview-link-handoff-contract) (`/audit?on&next=%2Flearn%2F<lesson-id>`), what changed and why, unresolved reader concerns and learner impact. Link the PR diff for the exact old/new question, options, feedback, best answer, hint, explanation, required flag and minimum length. Link the note for supporting sections and reader restatements. When part of a lesson revision, include this in its single handoff.

Learner impact:
  - finished, waiting and passed lessons stay as they are; for them the new question is just another check to try;
  - if the new prompt is required, a learner still working through the lesson, or one whose lesson was sent back, must complete it before sending;
  - parents see written questions only; on Review, a submission shows the written question as the learner saw it, and an old one is marked as changed.

If the owner asks for changes, revise and send the link again.
