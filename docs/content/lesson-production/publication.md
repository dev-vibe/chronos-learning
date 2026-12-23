# Implementation and publication

Part of the [lesson creation runbook](../lesson-creation-runbook.md#operational-path). Use only for the current phase.

## Stage 15 — Implement the repository content

Follow the existing bounded-module architecture:

1. Refine the Stage 14A draft in `content/lessons/<lesson-slug>.ts`; do not replace it with a second implementation.
2. Define reviewed `Source[]` entries.
3. Define atomic `Claim[]` entries with kind, certainty, sources, and review status.
4. Define approved `MediaAsset[]` entries only after the specialist media process. Implement every approved Required/Recommended media row from the checkpoint (maps via the historical-map runbook and `historical-map` module when that is the teaching form).
5. Define `UnderstandingPrompt[]` entries with stable IDs and `required` flags.
6. Define the `Lesson` with stable identity, chronology, significance, required section IDs, sections/modules, and complete reference lists.
7. Define zero or one normally expected `KnowledgeCard`; use more only with explicit product approval.
8. Export one `AuthoredContentModule` for the bounded lesson.
9. Add the module to the small `content/chronos.ts` aggregation boundary. Do not move authored content into the aggregator.
10. Add or update the relevant journey entry in `content/journeys/`.
11. Update the media catalog/manifests through the pipeline, never by hand-editing generated outputs. Follow the media publishing runbook's runtime-source prep before `media:add` / `media:build`.
12. Publishing needs no SQL. The database holds no lesson configuration; a lesson goes live when `status: 'published'` merges to main. The cards a pass awards come from each card's `unlockLessonId`.
13. Keep unpublished or incomplete neighbors fail-closed and non-completable.
14. Do not proceed to Stage 16 while an approved Recommended map or core evidence visual remains unimplemented without explicit deferral.
15. Verify the selected media method and reviewed reference/data-to-final fidelity using Stage 10; generation is optional, provenance is required.
16. Before registering any final image, complete its visible `## Image lifecycle` block in the lesson research note. The implementation gate must be able to match every ready media intention to its media ID in that section.

Use stable IDs everywhere. Array position is not identity. Do not duplicate lesson copy inside React components, migrations, or test fixtures when the repository module can be used.

## Stage 16 — Confirm the draft is ready

Run the implementation gate on the approved, still-draft lesson. Include the [final sign-off heading](authoring-templates.md#final-sign-off) with outstanding items explicitly pending.

```text
npm run lesson:gate -- --lesson <lesson-id> --note <path> --gate implementation
```

Proceed to Stage 18 on success. `lesson:prepare-publication` enforces the release gate on the draft **before** writing; a separate `npm run lesson:gate -- --lesson <lesson-id> --note <path> --gate release` is for diagnosis, not another routine run. Report documented legacy failures with baseline evidence. Never bypass a failed gate.

## Stage 17 — Learner observation (not a per-lesson step)

Observation with real learners is a separate, sampled product program run by the owner; see the [learner-observation protocol](learner-observation.md). It gates no lesson. Never invent participants or results, and do not describe proxy or AI review as evidence of age fit.

## Stage 18 — Publish, then correct when needed

Publication is a repository change. Merging `status: 'published'` to main makes the lesson live; there is no migration or database step. The owner's prototype approval was the editorial review. Do not restart Stages 0–16.

For an approved lesson after a pause, inspect the branch note and actual state. Confirm approval covers this version. Complete missing implementation/media work in Stage 15 and check it at 16. If already cut over on the branch, verify fingerprints, review unregistration, previous gate evidence and completed steps, then resume at the first unfinished step. The preparation command does **not** validate a published lesson as a draft; never use rerunning it as proof. Resolve inconsistent or partial state before proceeding.

### Publication procedure

1. Flip the lesson to published:

   ```text
   npm run lesson:prepare-publication -- --lesson <lesson-id> --note <path> --apply-status
   ```

   This checks the release gate, sets `status` to `published`, records the lesson's prompt fingerprints, unregisters the lesson from `content/prototype-reviews.ts` (removing the draft-only notes) and lists the lesson media IDs. Keep the archived review file under `content/prototype-reviews/`.
2. Run `npm run validate:content` and `npm test` once on the cutover. CI covers typecheck and build.
3. Follow [lesson releases](../../architecture/media-publishing.md#lesson-releases) for the listed IDs only. Publish all approved lesson, hero and card images to Vercel Blob. Commit the verified delivery receipt and run `npm run assets -- check` before merging. Skip uploads if there are no eligible IDs. Record provider, IDs and verification results in the research note. Keep the hosted lesson check with the owner.
4. Commit, push and put the [direct preview link](../lesson-creation-runbook.md#preview-link-handoff-contract) in the same PR.
   In candidate verification, also use a separate ordinary browser profile with audit off. Find the lesson from Library or Search, check a fresh deep link, then use a synthetic learner with the relevant prerequisites complete. Confirm the next action leads to an accessible lesson or an honest end. A preview must leave progress alone. If the candidate is still draft-only, check exclusion from ordinary discovery and run the published-state path in a local fixture. Record any path you could not verify in the existing handoff.

5. **Owner touchpoint 3.** Use the candidate preview host with `/audit?on&next=%2Flearn%2F<lesson-id>` so unfinished prerequisites cannot lock the owner out. Include `/audit?off` on the same host for leaving audit mode. Keep the normal learner route and production prerequisites unchanged. Ask the owner to report whether the following hold.
   - the lesson opens at the top;
   - each written check saves a sincere attempt and each selection allows retry until the best-supported choice succeeds;
   - finishing sends the answers for review, and a pass from `/review` shows the celebration with the card (or the no-card ending);
   - reopening the lesson starts at the top again;
   - the draft-only notes are gone.

   Do not open the lesson in a browser yourself, delegate the check, or infer a pass from deployment status. Fix any finding and send the link again.
6. After the owner's pass, make the final commit: set the queue row to `Complete` and fill the research note's `Final sign-off` (media verified, owner check).
7. Push the final commit, mark the PR ready if still draft and merge when required checks pass. The lesson is live when main deploys. No routine post-merge check or follow-up PR. If the PR already merged without step 6, use the [early-merge recovery](../lesson-production-queue.md#early-merge).

If a command fails, fix that command rather than inventing a parallel pipeline.

### Corrections after release

1. Assess severity and learner harm. Unpublish immediately for a serious factual, rights, safety or provenance issue.
2. Update the research note, claims and sources, content, media and tests as needed, in one PR. For replacement images, follow [lesson releases](../../architecture/media-publishing.md#lesson-releases) for the affected IDs. For a rights withdrawal, also flag every exposed URL for takedown. Removing a reference or a delivery receipt leaves previously published bytes accessible. Unpublishing is setting `status` back to `draft`; learners' saved progress and cards are kept.
3. Keep stable IDs when meaning is unchanged; create a new canonical lesson or a reviewed mapping when meaning changes materially.
   A published prompt's explanation, feedback, hint text and option order may be corrected under the same ID. Fixing its question, options, best answer, required flag or minimum length means a new prompt ID: follow the [prompt revision runbook](../prompt-revision-runbook.md) in the correction PR ([policy](../../architecture/prompt-changes.md)).
4. Send the owner the direct lesson preview link, following the preview-link contract, even for a one-line fix.

Monitoring drop-off, misconceptions, media delivery and learner feedback after release is product work, not part of this workflow.
