# Chronos lesson creation runbook

Start here and in the [production queue](lesson-production-queue.md). The [phase files](#operational-path) are parts of this runbook: open only the current phase, the matching template block and any triggered specialist guidance. The [stage index](#stage-index) preserves old links; it is not a reading list.

For an approved release, go directly to [Stage 18](lesson-production/publication.md#stage-18--publish-then-correct-when-needed). For published content, use [revision or correction](#changing-a-published-lesson). Process-only requests do not start a lesson.

## Chronos in brief

- **What it is:** a history-learning app. Underneath, a knowledge graph; in use, a guided journey; over time, a personal illustrated atlas. The World History Spine teaches chronological orientation; optional Story Arcs, Idea Trails and Investigations go deeper. A lesson exists once and can appear in several journeys with journey-specific framing; completing it anywhere completes it everywhere.
- **Who it serves:** learners aged 11–15, mainly homeschooling. Draft for a roughly 12–13-year-old reader; adults should still find it credible. Parents follow progress from their own account, outside the learner shell.
- **What a lesson must achieve:** the learner forms an accurate, memorable, evidence-aware mental model, can tell someone in their own words what happened and why, has used the history to make a judgment or explain a fresh case (Stage 6A), and knows the next action. Shipping a page is not the goal.
- **Questions:** every question a learner reads sounds like a curious person asking, not an exam or a research paper. If a 12-year-old cannot tell what a question wants after one read, the question is wrong, not the learner.
- **Editorial priority:** Tell the most compelling true story the evidence allows. Give a learner a reason to care, a question worth pursuing and a sense of how life changed. Let pacing, naming and layout guidance serve that goal. Preserve historical accuracy, source checks, accessibility and owner decisions.
- **Tone:** warm, intelligent, calm and spacious, like an editorial history publication or a museum companion. Lessons are told as true stories: real people, places and objects, with stakes and surprises, told straight. Not a game, a terminal or a textbook dump. No mascots, loot, XP, streaks, timers or score spectacle.
- **Shell:** every lesson renders in the same Learn shell: a journey rail plus one scrolling lesson of five to eight semantic sections, short understanding prompts and an explicit completion action. Reopening always starts at the top.
- **Knowledge Cards:** deterministic memory anchors earned when a parent passes the learner's finished lesson. Never random, duplicated, ranked by rarity, or mandatory.
- **Evidence honesty:** observation, interpretation, reconstruction, uncertainty and later tradition are always distinguished. Generated imagery is never presented as evidence.
- **Where content lives:** the repository is canonical. Lesson modules live in `content/lessons/`, are registered in `content/chronos.ts` and are ordered in `content/journeys/`. The database holds only learner state, parent links and reviews, never lesson configuration.
- **Who decides:** Carlin is the product owner and the only approver. AI may research, draft and validate. It may not be the sole historical, rights or publication reviewer, and it never approves on the owner's behalf.

## Invocation contract: “Create the next lesson”

“Next lesson” is sufficient. Do not ask for a topic. Fetch `dev-vibe/chronos-learning` and read this guide and the queue from latest `origin/main`. Stop if either is missing. Linear is optional context, never a login, lookup, branch-name or status requirement.

1. **Discover work before selecting.** Check the current checkout, local branches/worktrees, remote heads and all open PRs (including drafts and older `cowork/`, `claude/` or issue-key branches). Use `git branch -avv`, `git worktree list`, `git ls-remote --heads origin` and `gh pr list --state open --limit 1000 --json number,headRefName,title,url`. For candidate heads inspect their queue diff and lesson note by canonical ID. A branch name alone is not a claim. Ignore completed merges, reverted starts, revisions and unrelated branches.
2. **Resume first.** Apply the [selection rules](lesson-production-queue.md#selection-rules). An unmerged lesson can still say `Ready` on main. Read the latest branch note, not a possibly stale PR summary. Continue on that branch/PR at the first unfinished action. Reuse recorded approvals; missing evidence is not approval. If discovery fails or ownership conflicts, report the gap before starting anything new.
3. **Claim new work once.** Check the selected row against the [roster data](data/world-spine-canonical-roster.csv) and implemented dependencies. Create `lesson/<canonical-id>` from latest `origin/main`. First commit: only that row to `Active`. Publish the branch only if absent: `git push -u --force-with-lease=refs/heads/<branch>: origin HEAD:refs/heads/<branch>` (replace both placeholders, retain the empty expected value). Never overwrite an existing ref. On collision fetch and resume the winning branch. This protects one ID, not two different IDs: recheck for competing claims before research.
4. **Open one draft PR immediately** with `gh pr create --draft` targeting `main`. Include the canonical ID and link the note as soon as it exists. Reuse this PR through release. If the push or PR fails, report the branch and resume that step; a local commit is not a shared reservation. Preserve unrelated work. Existing lesson branches keep their names and history.

### Owner touchpoints

Only Carlin can approve. Each of the three stops below requires an explicit response. Record it once, with date and reference, in the lesson note. A passing script, model assessment, deployment or elapsed time never substitutes. Reopen a decision only when its substance changes. A clear yes with a specific edit authorizes that direction including the edit. Record it, check the affected evidence and proceed. Ask again only about a real choice that remains unresolved or a new finding that changes what the owner approved.

### Preview-link handoff contract

Every learner-prototype, implementation, review, and correction handoff must include a clickable Markdown link directly to the current lesson preview in the final user-facing response. Repeat the link every time, including after a one-line copy change or when the URL has not changed. Do not rely on a link in earlier commentary, a previous turn, a PR, or an editorial record. A PR link, source-file link, bare route, or app homepage does not replace the lesson preview.

Use the actual branch/deployment URL and exact lesson route, retaining any required preview/audit query parameters. Prefer the current hosted branch preview; identify it as a preview rather than production. If deployment is pending or access requires sign-in, include the known link with that caveat and do not claim the latest content is verified there. If no hosted preview exists, link a running local preview and state that it is local; if neither is available, explain the blocker rather than inventing a URL. Before a learner prototype exists, link the actual research packet being presented instead.

Before sending the final response, check: **Can the user open the lesson being discussed from this message alone?**

## Operational path

Keep the learner’s path in view. Use the [current behavior table](../product/learning-experience.md) to resolve older examples about reopening, checks, cards and preview access. Apply the checks in the relevant stage. No extra owner review is needed.

| Enter when | Read and produce | Exit |
| --- | --- | --- |
| New claim | [Research, 0–3B](lesson-production/research.md): bound the story, test evidence and alternatives, prepare the decision card. | **Stop 1:** send the card and linked packet. Wait for explicit direction approval or changes. |
| Direction accepted | [Authoring, 4–13](lesson-production/authoring.md), including [prompts, 12](lesson-production/prompts.md): substantiate claims, refine the same brief and build the storyboard. | Continue directly to the draft. |
| Storyboard ready | [Prototype and review, 14 → 14A → 14D → 14C → 14B](lesson-production/review.md): real Learn shell, checks, independent readers, author review. | **Stop 2:** preview and decisions. Explicit prototype approval authorizes final media and publication. |
| Prototype approved | [Implementation and publication, 15–18](lesson-production/publication.md): finish approved media, validate the draft, cut over and verify the release candidate. | **Stop 3:** hosted preview and five checks for Carlin alone. |
| Hosted check passed | [Finish in the same PR](lesson-production/publication.md#publication-procedure): final sign-off, `Complete`, merge. | Done. No routine production recheck or closeout PR. [Recover an early merge](lesson-production-queue.md#early-merge) only if needed. Flag fewer than three remaining `Ready` candidates. |

Keep the work draft if a requirement cannot be met. Record concrete blockers and the safe next action; do not repeat completed phases or turn optional material into mandatory paperwork.

## Specialist runbooks

Open these only when triggered. They own their details; this runbook decides when they are needed.

- Historical maps: [`historical-map-production.md`](historical-map-production.md)
- Image research, rights, provenance or generation: [`media-provenance-research-and-generation.md`](../prompts/media-provenance-research-and-generation.md)
- For new, revised or corrected images, use the [media runbook](../architecture/media-publishing.md) for ingestion and [lesson releases](../architecture/media-publishing.md#lesson-releases) for required Vercel Blob publication, verification and rollback. Keep all release writes out of prototype builds.
- A new reusable lesson module or other platform change is not lesson work. Handle it separately under `AGENTS.md`.

## Changing a published lesson

- **Revision:** any request to revise, redo or improve a published lesson, or one of its prompts or its card, follows the [lesson revision runbook](lesson-voice-revision-runbook.md). Its audit decides whether the telling, each prompt and the card need work, and it does them in one PR with one owner check. A prompt whose question, options, best answer or answer logic changes gets a new ID through the [prompt revision runbook](prompt-revision-runbook.md), which the revision runbook calls.
- **Material revision:** a change to the durable understanding, central claims or their certainty, a prompt's teaching job, adding or removing a prompt (except the three prompt fixes the revision runbook allows: splitting a two-part prompt, refocusing a prompt that quizzes an evidence limit onto the kid's question, and replacing the written prompt with the big question), dropping a section's teaching job, completion rules, the card's subject or adding or removing a card, the teaching job of an existing image, or journey position. Re-enter the earliest affected stage in the lesson's research note.
- **Restructure:** use the [revision rules](lesson-voice-revision-runbook.md#when-to-use-it) for changes that preserve every teaching job. Show simple regrouping in the final review. Get outline approval before narrowing the historical question or changing the order of teaching jobs.
- **Correction** (an error or harm in the published lesson): [Stage 18's correction path](lesson-production/publication.md#corrections-after-release).

## Non-negotiable product rules

- Repository-authored content is canonical. The database holds learner progress, parent links and reviews, never lesson, prompt or card configuration.
- One lesson has one stable identity even when reused in multiple journeys. Journey-specific framing belongs to `JourneyEntry`.
- Lessons normally contain five to eight stable semantic sections. Use fewer or more only when the learning sequence genuinely requires it and document the exception.
- Required lessons normally contain one to three required understanding prompts, usually two.
- Completion requires the best-supported answer on each required multiple-choice check (learners retry until they find it) and a sincere written attempt, and only occurs through the explicit completion action. Finishing sends the learner's written answers to a linked parent; the parent's pass awards the lesson's cards.
- Every lesson opens at the top. Explored-section state may inform progress UI but must not trigger a resume banner, automatic scrolling, or viewport restoration.
- Related lessons and optional journeys are navigation, not instructional sections or completion requirements.
- A reconstruction is never presented as direct evidence. Uncertainty is never hidden merely to make prose cleaner.
- Knowledge Cards are deterministic memory anchors, not loot. A lesson may have no card if no honest, useful memory object exists.
- On a [first encounter](lesson-production/research.md#first-encounters), help the learner picture a particular community as well as follow the story. Carry one grounded impression of life there from research through the storyboard to the independent read. Include it in the lesson itself, even when a later Story Arc will go deeper.
- At the opening, look first for an [immersive hero grounded in the evidence](lesson-production/authoring.md#choosing-the-opening-image). Give learners a way into the people, place and time. Let the evidence determine how much of the scene to show.
- Every lesson gets an explicit visual-interest pass — look for a compelling, historically responsible way to show evidence, place, change, comparison, or a scene that helps the learner enter the subject. Media is selected because it teaches. A lesson has no image, map, audio, or video quota; record why text is clearer if no meaningful visual survives the pass.
- Select media methods by teaching purpose and fidelity using Stage 10. Licensed originals, native/vector and raster factual visuals, and generated reconstruction have distinct appropriate roles.
- Never let visual polish alter reviewed geometry, measurements, labels, relationships, subject details, or uncertainty. Generation is not required for stylistic consistency.
- Each section has one learner-facing title (`heading`). The heading names the subject or teaching job in ordinary words. It orients; it is not a joke, metaphor, riddle, or magazine punchline. Interest comes from the history, not from the title.
- Do not stack a second attention-grabbing title, slogan, or paraphrase immediately under the heading.
- `purpose` is authoring metadata for storyboards, agents, and review. It is not learner-facing copy and must not read like a second headline.
- Module `title` / `eyebrow` appear only when they add a distinct teaching job (for example, an evidence close-read cue or a place label). If a module is the section’s sole content block, prefer the section heading alone and keep the module title short, literal, or empty of slogan energy.
- Claim IDs, section IDs, and durable-understanding sentences follow the same voice. Do not encode a heading metaphor into the knowledge model.

## The authoring record

Use one `docs/research/<lesson>.md` note and the [authoring template](lesson-production/authoring-templates.md). Update the brief in place. Preserve owner decisions, material changes, source locators, unresolved issues and review evidence. Link to authored content instead of duplicating it in chat, a plan or the PR. At each handoff commit and push the note and link the actual revision. Keep `Production record version: 2` unindented on its own line in new records. Existing records retain their gate contract.

## Stage index

Legacy bookmarks below link to the relevant section. Follow the phase order above.

<details>
<summary>Open stage references</summary>

## [Stage 0 — Establish the work boundary](lesson-production/research.md#stage-0--establish-the-work-boundary)

## [Stage 1 — Write the node proposal](lesson-production/research.md#stage-1--write-the-node-proposal)

### [Historical significance and proportion](lesson-production/research.md#historical-significance-and-proportion)

## [Stage 2 — Plan the research](lesson-production/research.md#stage-2--plan-the-research)

## [Stage 3 — Gather sources in a deliberate order](lesson-production/research.md#stage-3--gather-sources-in-a-deliberate-order)

## [Stage 3A — Audit recent upsets and proposed revisions](lesson-production/research.md#stage-3a--audit-recent-upsets-and-proposed-revisions)

## [Stage 3B — Present the research-direction checkpoint](lesson-production/research.md#stage-3b--present-the-research-direction-checkpoint)

## [Stage 4 — Build the claim ledger before drafting prose](lesson-production/authoring.md#stage-4--build-the-claim-ledger-before-drafting-prose)

## [Stage 5 — Weigh and select the content](lesson-production/authoring.md#stage-5--weigh-and-select-the-content)

## [Stage 6 — Create the learning blueprint](lesson-production/authoring.md#stage-6--create-the-learning-blueprint)

## [Stage 6A — Write the kid's question and draft the checks](lesson-production/authoring.md#stage-6a--write-the-kids-question-and-draft-the-checks)

## [Stage 7 — Perform the ages 11–15 design pass](lesson-production/authoring.md#stage-7--perform-the-ages-1115-design-pass)

### [Voice and storytelling](lesson-production/authoring.md#voice-and-storytelling)

### [Point-first sections](lesson-production/authoring.md#point-first-sections)

## [Stage 8 — Storyboard the lesson flow](lesson-production/authoring.md#stage-8--storyboard-the-lesson-flow)

## [Stage 9 — Map the storyboard to typed components](lesson-production/authoring.md#stage-9--map-the-storyboard-to-typed-components)

### [Guess before reading](lesson-production/authoring.md#guess-before-reading)

### [Lesson terms](lesson-production/authoring.md#lesson-terms)

## [Stage 10 — Make the media plan](lesson-production/authoring.md#stage-10--make-the-media-plan)

### [Media method and fidelity policy](lesson-production/authoring.md#media-method-and-fidelity-policy)

### [Required image lifecycle record](lesson-production/authoring.md#required-image-lifecycle-record)

### [Video decision gate](lesson-production/authoring.md#video-decision-gate)

## [Stage 11 — Decide whether the lesson earns a Knowledge Card](lesson-production/authoring.md#stage-11--decide-whether-the-lesson-earns-a-knowledge-card)

## [Stage 12 — Author understanding prompts and feedback](lesson-production/prompts.md#stage-12--author-understanding-prompts-and-feedback)

## [Stage 13 — Author journey framing and connections](lesson-production/authoring.md#stage-13--author-journey-framing-and-connections)

## [Stage 14 — Write the research and editorial note](lesson-production/review.md#stage-14--write-the-research-and-editorial-note)

## [Stage 14A — Build the unpublished Learn-shell prototype](lesson-production/review.md#stage-14a--build-the-unpublished-learn-shell-prototype)

## [Stage 14D — Targeted passes (before the kid read)](lesson-production/review.md#stage-14d--targeted-passes-before-the-kid-read)

## [Stage 14C — Kid read (a fresh reader tries the lesson cold)](lesson-production/review.md#stage-14c--kid-read-a-fresh-reader-tries-the-lesson-cold)

## [Stage 14B — Check the prototype and request owner approval](lesson-production/review.md#stage-14b--check-the-prototype-and-request-owner-approval)

## [Stage 15 — Implement the repository content](lesson-production/publication.md#stage-15--implement-the-repository-content)

## [Stage 16 — Confirm the draft is ready](lesson-production/publication.md#stage-16--confirm-the-draft-is-ready)

## [Stage 17 — Learner observation (not a per-lesson step)](lesson-production/publication.md#stage-17--learner-observation-not-a-per-lesson-step)

## [Stage 18 — Publish, then correct when needed](lesson-production/publication.md#stage-18--publish-then-correct-when-needed)

### [Publication procedure](lesson-production/publication.md#publication-procedure)

### [Corrections after release](lesson-production/publication.md#corrections-after-release)

</details>
