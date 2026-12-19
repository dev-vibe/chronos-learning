# Chronos lesson production queue

The [creation runbook](lesson-creation-runbook.md) orchestrates the work. This table owns production priority and eligibility. The [roster data](data/world-spine-canonical-roster.csv) owns identity, scope, chronology, prerequisites and neighbors; its planning labels are not production status. Match by canonical lesson ID.

Use branch and PR heads for work in progress, the branch's `docs/research/` note for decisions, and merged `main` for completion. Do not maintain a second plan, dated narrative here or separate issue status. Existing Linear links are optional history ([queue](https://linear.app/ashs-workshop/issue/ASH-65/maintain-the-canonical-chronos-lesson-production-queue), [runbook](https://linear.app/ashs-workshop/issue/ASH-64/create-the-canonical-end-to-end-lesson-creation-runbook)). Put any new owner constraints in the repo, not only in an issue.

## Curriculum prerequisites and production dependencies

Canonical-roster prerequisites govern learner and curriculum sequencing: they state what a learner should understand before a node. The **Production dependencies** column below governs whether an agent may begin creating a lesson. Implementation may therefore occur outside learner-facing chronological order when its production dependencies are satisfied.

Implementation order never overrides canonical Journey order. Completing a later lesson early does not remove, fulfill, or permit learners to skip its curriculum prerequisite. In particular, `lesson.farming.multiple-origins` remains the curriculum prerequisite for `lesson.farming.settlements`, even though Farming and Settlements published first.

## Selection rules

1. Resume an `Active` row on main or an unmerged lesson head first. A final `Complete` commit awaiting merge still owns the lesson: finish that PR. Do not restart it or assume it satisfied a dependency. A closed, unmerged PR or conflicting heads require reconciliation, not automatic abandonment.
2. Normally only one lesson is active. Parallel ownership requires explicit approval and independent scopes. If multiple claims conflict or an owner redirect would displace active work, preserve it and resolve ownership before claiming more.
3. Otherwise take the lowest production-order `Ready` row satisfying the owner's explicit constraints (e.g. era or exclusion) and production dependencies. Verify prerequisites for production against merged content. A condition explicitly due **before drafting** belongs in the research brief. Record a one-off selection in the note, without reordering the table or learner journey.
4. Never silently promote, invent or reorder rows. If nothing qualifies, name the blocking dependencies and ask for the smallest curriculum decision. Maintain at least three reviewed future candidates when possible; flag a shortfall rather than filling it automatically.
5. Follow the [claim procedure](lesson-creation-runbook.md#invocation-contract-create-the-next-lesson). Two queue changes in that lesson's PR: `Active` in its first commit, then `Complete` with PR link in the final commit **after** Carlin passes the hosted check. No routine follow-up PR or post-merge verification. See [early merge](#early-merge) if the original PR can no longer take that commit.

## Early merge

If a lesson PR merged before sign-off was recorded, first compare the merged lesson with the version the owner checked. Verify the original PR, note, required checks and media receipts. Recover only missing work. A deployment or merge never implies approval.

- If the hosted pass is missing or the reviewed lesson changed, keep the row open. Send the owner the actual published lesson link and the [five checks](lesson-production/publication.md#publication-procedure). Wait for an explicit pass on that version. Resolve any failed release requirement before recording completion.
- Once verified, use a separate documentation commit in an existing queue PR, or a small repair PR if none exists. Record the real check date, owner reference, original merged PR and reason for the exception in the lesson note. Change only that row to `Complete` and keep its original PR link. Link the repair to later editors until it merges. Do not replay publication or bundle learner edits with the repair.

## Status vocabulary

| Status | Meaning |
| --- | --- |
| `Planned` | Canonical inclusion is approved, but the node is not approved for automatic selection. |
| `Ready` | Scope and production candidacy are approved; production dependencies still control eligibility. |
| `Active` | Claimed on its branch; the draft PR points to the latest research note and checkpoint. |
| `Blocked` | A named decision, dependency, rights issue, or platform gap prevents work. |
| `Complete` | Owner-checked and published, with the record merged in the lesson PR or a documented early-merge repair. |

## Approved production runway

The production order below is operational and may differ from canonical learner order. That difference does not change the ordered World Spine or its curriculum prerequisites.

| Production order | Lesson | Spine position | Why it is queued | Production dependencies | Status | PR / optional references |
| ---: | --- | ---: | --- | --- | --- | --- |
| 10 | `lesson.humans.migrations-and-interbreeding` — Migrations, Encounters, and Ancient DNA | 2 | Product-owner direction: continue the World History opening sequence immediately after Human Origins. | Human Origins merged and verified; source and claim brief approved with a Neanderthal card | `Complete` | [ASH-73](https://linear.app/ashs-workshop/issue/ASH-73/research-and-publish-migrations-encounters-and-ancient-dna) · [PR #19 merged](https://github.com/dev-vibe/chronos-learning/pull/19) |
| 15 | `lesson.humans.sahul-crossing` — Crossing to Sahul | 3 | Product-owner direction (2026-09-03): backfill first-era World Spine position 3 in parallel with Pyramids, Builders, and Evidence. | Satisfied | `Complete` | [ASH-109](https://linear.app/ashs-workshop/issue/ASH-109/research-and-publish-crossing-to-sahul) · [PR #35 merged](https://github.com/dev-vibe/chronos-learning/pull/35) |
| 20 | `lesson.farming.multiple-origins` — Many Beginnings of Farming | 7 | Establish the global frame that prevents a single “Neolithic Revolution” story. | No prior lesson implementation; source and claim brief is the first research gate | `Complete` | [ASH-74](https://linear.app/ashs-workshop/issue/ASH-74/research-and-publish-many-beginnings-of-farming) · [PR #22 merged](https://github.com/dev-vibe/chronos-learning/pull/22) |
| 30 | `lesson.animals.domestication-and-pastoralism` — Animals, Herding, and Mobility | 9 | Explain mobile pastoral lifeways as a durable complement and alternative to settled farming. | Many Beginnings of Farming implementation available (satisfied); promoted from `Planned` to production by Carlin on October 29, 2026, so Steppe Mobility and the Chariot can follow | `Complete` | [ASH-114](https://linear.app/ashs-workshop/issue/ASH-114/research-and-publish-animals-herding-and-mobility) · [PR #86 merged](https://github.com/dev-vibe/chronos-learning/pull/86) · [Live lesson](https://chronos-learning.vercel.app/learn/lesson.animals.domestication-and-pastoralism) · [Research record](../research/animals-herding-and-mobility.md) |
| 40 | `lesson.technology.wheels-metals-and-work` — Wheels, Metals, and Specialized Work | 10 | Provide the material and labor-system bridge into early cities and states. Promoted by Carlin on October 29, 2026 so that Bronze Age Exchange Networks (order 110) can follow. | Satisfied (Farming and Settlements merged); dedicated source brief is the lesson's Stage 3 research | `Complete` | [ASH-115](https://linear.app/ashs-workshop/issue/ASH-115/research-and-publish-wheels-metals-and-specialized-work) · [PR #87 merged](https://github.com/dev-vibe/chronos-learning/pull/87) · [Live lesson](https://chronos-learning.vercel.app/learn/lesson.technology.wheels-metals-and-work) · [Research record](../research/wheels-metals-and-specialized-work.md) |
| 50 | `lesson.egypt.nile-state` — The Nile and an Early Egyptian State | 13 | Add a contrasting, evidence-rich pathway to early state formation. | Uruk reference implementation available | `Complete` | [ASH-97](https://linear.app/ashs-workshop/issue/ASH-97/research-and-publish-the-nile-and-an-early-egyptian-state) · [PR #24 merged](https://github.com/dev-vibe/chronos-learning/pull/24) |
| 60 | `lesson.caral.andean-urbanism` — Caral and Early Andean Urbanism | 14 | Add an independently developed urban case that challenges one-path models of cities. | Many Beginnings of Farming implementation available | `Complete` | [ASH-98](https://linear.app/ashs-workshop/issue/ASH-98/research-and-publish-caral-and-early-andean-urbanism) · [PR #26 merged](https://github.com/dev-vibe/chronos-learning/pull/26) |
| 70 | `lesson.egypt.pyramids-and-state-labor` — Pyramids, Builders, and Evidence | 15 | Teach how context, phase, date, attribution, use, and purpose differ, using Giza plus concise Osirion, Hawara, and stone-vessel comparisons. | Satisfied | `Complete` | [ASH-99](https://linear.app/ashs-workshop/issue/ASH-99/research-and-publish-pyramids-builders-and-evidence) · [PR #29 merged](https://github.com/dev-vibe/chronos-learning/pull/29) |
| 80 | `lesson.indus.cities-and-signs` — Indus Cities and Undeciphered Signs | 16 | Add a major independent urban tradition and teach disciplined inference from archaeology when writing cannot be read. | Early Writing Systems merged and verified; parallel production explicitly authorized by Carlin September 9, 2026 | `Complete` | [ASH-100](https://linear.app/ashs-workshop/issue/ASH-100/research-and-publish-indus-cities-and-undeciphered-signs) · [PR #41 merged](https://github.com/dev-vibe/chronos-learning/pull/41) |
| 90 | `lesson.nubia.kerma-and-nile-world` — Kerma and the Middle Nile | 17 | Explain the Nile as a connected political world rather than an Egypt-only story. | Satisfied | `Complete` | [ASH-101](https://linear.app/ashs-workshop/issue/ASH-101/research-and-publish-kerma-and-the-middle-nile) · [PR #47 merged](https://github.com/dev-vibe/chronos-learning/pull/47) · [Live lesson](https://chronos-learning.vercel.app/learn/lesson.nubia.kerma-and-nile-world) · [Research record](../research/kerma-and-middle-nile.md) |
| 100 | `lesson.mesopotamia.akkadian-empire` — Akkad and the Problem of Empire | 18 | Introduce empire as a recurring political strategy rather than a celebratory first. | Early Writing Systems merged and verified | `Complete` | [ASH-102](https://linear.app/ashs-workshop/issue/ASH-102/research-and-publish-akkad-and-the-problem-of-empire) · [PR #49 merged](https://github.com/dev-vibe/chronos-learning/pull/49) · [Research record](../research/akkad-and-the-problem-of-empire.md) |
| 110 | `lesson.bronze-age.exchange-networks` — Bronze Age Exchange Networks | 19 | Show that early states depended on cross-regional exchange and specialist intermediaries. | Wheels, Metals, and Specialized Work implementation available | `Complete` | [ASH-103](https://linear.app/ashs-workshop/issue/ASH-103/research-and-publish-bronze-age-exchange-networks) · [PR #103 merged](https://github.com/dev-vibe/chronos-learning/pull/103) · [Live lesson](https://chronos-learning.vercel.app/learn/lesson.bronze-age.exchange-networks) · [Research record](../research/bronze-age-exchange-networks.md) |
| 120 | `lesson.steppe.chariots-and-mobility` — Steppe Mobility and the Chariot | 20 | Provide a causal bridge between mobile societies and changing Eurasian states. | Animals, Herding, and Mobility implementation available | `Complete` | [ASH-104](https://linear.app/ashs-workshop/issue/ASH-104/research-and-publish-steppe-mobility-and-the-chariot) · [PR #109](https://github.com/dev-vibe/chronos-learning/pull/109) · [Live lesson](https://chronos-learning.vercel.app/learn/lesson.steppe.chariots-and-mobility) · [Research record](../research/steppe-mobility-and-the-chariot.md) |
| 130 | `lesson.mesopotamia.law-and-kingship` — Law, Kingship, and Hammurabi's Babylon | 21 | Use a famous law collection to teach what royal laws reveal—and what they do not prove about practice. | Akkad lesson implementation available | `Complete` | [ASH-105](https://linear.app/ashs-workshop/issue/ASH-105/research-and-publish-law-kingship-and-hammurabis-babylon) · [PR #51](https://github.com/dev-vibe/chronos-learning/pull/51) · [Research record](../research/law-kingship-hammurabi-babylon.md) |
| 140 | `lesson.china.shang-bronze-and-writing` — Shang Power, Bronze, and Oracle Bones | 22 | Anchor early Chinese state formation in surviving bronze objects and inscriptions. | Wheels, Metals, and Specialized Work implementation available | `Complete` | [ASH-106](https://linear.app/ashs-workshop/issue/ASH-106/research-and-publish-shang-power-bronze-and-oracle-bones) · [PR #105 merged](https://github.com/dev-vibe/chronos-learning/pull/105) · [Live lesson](https://chronos-learning.vercel.app/learn/lesson.china.shang-bronze-and-writing) · [Research record](../research/shang-power-bronze-and-oracle-bones.md) |
| 150 | `lesson.bronze-age.diplomacy-and-rivalry` — Diplomacy and Rivalry in the Late Bronze Age | 23 | Make interstate causality visible before the region's political transformation. | Bronze Age Exchange Networks implementation available | `Active` | [ASH-107](https://linear.app/ashs-workshop/issue/ASH-107/research-and-publish-diplomacy-and-rivalry-in-the-late-bronze-age) |
| 160 | `lesson.bronze-age.transformation` — The Late Bronze Age Transformation | 24 | Replace a single-cause collapse story with a teachable, regionally uneven evidence problem. | Diplomacy and Rivalry implementation available; close the Late Bronze Age regional-variation research gate in the lesson brief before drafting learner prose | `Ready` | [ASH-108](https://linear.app/ashs-workshop/issue/ASH-108/research-and-publish-the-late-bronze-age-transformation) |

Publishing position 7 after position 8 does not change canonical learner order. `lesson.farming.multiple-origins` remains the curriculum prerequisite for `lesson.farming.settlements`, and that prerequisite cannot be skipped. Producing positions 15–24 before positions 9–10 likewise does not permit learners to skip Animals, Herding, and Mobility or Wheels, Metals, and Specialized Work.

## Completed reference lessons in the approved segment

| Lesson | Spine position | Evidence of completion | Notes |
| --- | ---: | --- | --- |
| `lesson.humans.homo-sapiens-origins` — Our Species Begins in Africa | 1 | [ASH-72](https://linear.app/ashs-workshop/issue/ASH-72/rebuild-and-publish-our-species-begins-in-africa) · [PR #18 merged](https://github.com/dev-vibe/chronos-learning/pull/18) | Clean-slate rebuild approved and merged 2026-07-26 after the ASH-69 preview was rejected. Decision packet in `docs/research/homo-sapiens-origins.md`. |
| `lesson.humans.migrations-and-interbreeding` — Migrations, Encounters, and Ancient DNA | 2 | [ASH-73](https://linear.app/ashs-workshop/issue/ASH-73/research-and-publish-migrations-encounters-and-ancient-dna) · [PR #19 merged](https://github.com/dev-vibe/chronos-learning/pull/19) | Spine position 2 published 2026-07-27. Decision packet in `docs/research/migrations-and-ancient-dna.md`. |
| `lesson.uruk.first-city` — Uruk: Life in an Early City | 11 | Merged responsive Learn loop and supporting media work | First complete vertical slice and migration reference; not a universal content template. |
| `lesson.writing.early-systems` — From Marks to Proto-Cuneiform | 12 | [ASH-63](https://linear.app/ashs-workshop/issue/ASH-63/publish-early-writing-systems-and-prove-the-reusable-learn-pipeline) · [PR #8 merged](https://github.com/dev-vibe/chronos-learning/pull/8) | Second approved reference proving the reusable content, media, completion, and recovery pipeline. |
| `lesson.farming.settlements` — Farming and Settlements | 8 | [ASH-70](https://linear.app/ashs-workshop/issue/ASH-70/research-and-publish-farming-and-settlements) · [PR #15 merged](https://github.com/dev-vibe/chronos-learning/pull/15) | Revision 2 approved 2026-07-21 and merged 2026-07-26 after the first preview failed product-owner review. Decision packet in `docs/research/farming-settlements.md`. |

## Approved boundary

This queue records World Spine positions 1–3, each added by explicit product-owner direction, plus positions 7–14 and the August 31, 2026 extension through 15–24. On 2026-09-03 the product owner promoted position 3, Crossing to Sahul, onto the production runway in parallel with Pyramids. Positions 4–6 remain outside this runway and are not eligible for automatic selection. The complete roster remains the curriculum source of truth; this file owns operational production state.

## Queue-change checklist

- [ ] Lesson identity and learner-facing title are unambiguous.
- [ ] Canonical Spine position and production order are both intentional.
- [ ] Production dependencies and blocking decisions are named.
- [ ] Curriculum prerequisites remain authoritative in the canonical roster.
- [ ] Status follows the vocabulary above.
- [ ] Completed row links the lesson PR. Preserve existing historical links; no Linear issue required.
- [ ] Reordering or promotion to `Ready` has product/curriculum approval.
- [ ] `Complete` was recorded in the lesson PR or the [early-merge exception](#early-merge) is documented.
- [ ] At least three future candidates remain, or the runway gap is explicitly flagged.
