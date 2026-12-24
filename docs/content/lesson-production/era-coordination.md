# Coordinate World History by era

Use when the owner asks for parallel lesson production. The master is the current session. Each era is exactly one World History dropdown. Each commissioned lesson has its own child thread. Run the same [lesson runbook](../lesson-creation-runbook.md) inside every child.

## Dispatch from the live state

1. From current main run `node scripts/lesson/eras.mjs` or `node scripts/lesson/eras.mjs 03 04 --json`. This read-only command uses the actual dropdown definitions, content and production queue. It does not claim anything. Local Ready rows can have open PRs.
2. Check lesson refs and draft, open and closed unmerged PRs against canonical IDs. Reconcile the latest note on each head. A merged lesson must actually be available in main. Give every ID to just one coordinator, even when adjacent eras overlap. Resume the owner's current batch first.
3. Start one coordinator thread per requested dropdown, including a brief inventory check for an era with no commissioned work. Schedule in waves. Reserve enough capacity for children. With four live sessions use master, one era and two lesson workers. Refill a freed slot immediately. A coordinator that has finished its handoff can release its slot. Resume from PR notes after interruptions.
4. Within each era dispatch one separate child per eligible commissioned lesson, using production priority for dispatch and spine order for reading. A missing prerequisite in the learner path is a continuity concern. A production dependency explicitly requiring a merge is a stop. Return specific blockers to the master. Never change blocked rows or start replacement work just to fill a wave.
5. A child owns one lesson branch and draft PR. Isolate checkouts or write disjoint lesson files and let the master apply shared registries to each branch independently. Check the expected head on writes. Never let concurrent writers edit a shared queue or registry in one checkout. Rebuild combined previews from the latest reviewed heads. A combined preview is disposable and must never merge.
6. At each owner decision, collect the actual deliverables across eras for one review. Record approval against the items covered. Direction approval advances to playable drafts. Playable approval advances to media and release preparation. The hosted release check remains separate. Keep unapproved work at its current stage.

## Thread briefs

**Era lead** — Receive the chapter ID, owner scope, current PRs, dependencies and available worker count. Check transitions into and out of the chapter. Delegate each assigned lesson separately. Review the set for repeated hooks, unnecessary names, forced links to unfinished lessons, competing explanations and hero compositions. Return the ordered links, changes, risks and decision needed.

**Lesson author** — Receive the canonical ID, nearest available neighbors, approved note and current checkpoint. Follow the runbook from there. Give a twelve-year-old a real problem with stakes, a scene worth picturing and a reason to care. Preserve uncertainty and agency. Pick a distinctive, historically supportable opening painting that works at phone size. Keep final art pending until the prototype decision. Return the PR head, evidence, media plan, checks and open questions.

**Master** — Arrange independent editorial, blind and feedback passes using the [review protocol](review.md). Keep cold readers separate from author conversations. Check content, lesson behavior, chronology and navigation in the integrated reader, including both themes and screen sizes. Report exceptions explicitly. Send the owner a grouped list of direct links and a small set of decisions. Continue using the original lesson PRs and notes as the durable record.
