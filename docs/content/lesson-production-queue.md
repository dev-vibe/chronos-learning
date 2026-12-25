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
| 150 | `lesson.bronze-age.diplomacy-and-rivalry` — Diplomacy and Rivalry in the Late Bronze Age | 23 | Make interstate causality visible before the region's political transformation. | Bronze Age Exchange Networks implementation available | `Complete` | [ASH-107](https://linear.app/ashs-workshop/issue/ASH-107/research-and-publish-diplomacy-and-rivalry-in-the-late-bronze-age) · [PR #112](https://github.com/dev-vibe/chronos-learning/pull/112) · [Live lesson](https://chronos-learning.vercel.app/learn/lesson.bronze-age.diplomacy-and-rivalry) · [Research record](../research/diplomacy-and-rivalry-in-the-late-bronze-age.md) |
| 160 | `lesson.bronze-age.transformation` — The Late Bronze Age Transformation | 24 | Replace a single-cause collapse story with a teachable, regionally uneven evidence problem. | Diplomacy and Rivalry implementation available; close the Late Bronze Age regional-variation research gate in the lesson brief before drafting learner prose | `Ready` | [ASH-108](https://linear.app/ashs-workshop/issue/ASH-108/research-and-publish-the-late-bronze-age-transformation) |

Publishing position 7 after position 8 does not change canonical learner order. `lesson.farming.multiple-origins` remains the curriculum prerequisite for `lesson.farming.settlements`, and that prerequisite cannot be skipped. Producing positions 15–24 before positions 9–10 likewise does not permit learners to skip Animals, Herding, and Mobility or Wheels, Metals, and Specialized Work.

### How to select from the rest of the roster

Carlin authorized a readiness review across the existing World History roster on December 20, 2026. Keep 24 next, then fill the early gaps before continuing from 25. Read the numbered rows as one queue in increasing production order. A blocked row keeps its place. Skip it and any row waiting on it.

- In the tables below, numbers in the dependency column refer to Spine positions. A dash means there is no additional production dependency. The roster still governs learner prerequisites.
- `Ready` allows a research start. Apply the usual source, framing, image and owner checks. Position 24 retains its existing regional comparison before drafting.
- For a `Blocked` row, record the named review in the lesson note and obtain approval for the resulting scope before promotion. Research and review can proceed without claiming a lesson for production.

### Early lessons 4–6

| Production order | Lesson | Spine position | Teaching focus | Production dependencies or review needed | Status | PR / optional references |
| ---: | --- | ---: | --- | --- | --- | --- |
| 170 | `lesson.humans.ice-age-lifeways` — Living Through the Ice Age | 4 | Ask which tools were worth carrying between seasonal camps. Leave the question of routes to the Americas for 5. | — | `Complete` | [PR #124](https://github.com/dev-vibe/chronos-learning/pull/124) |
| 180 | `lesson.humans.peopling-americas` — Peopling the Americas | 5 | Compare what a dated footprint can establish with what it leaves open about routes past the ice. Keep competing routes visible. | After lesson 4 merges. | `Ready` | — |
| 190 | `lesson.climate.holocene-transition` — Climate Change at the Start of the Holocene | 6 | Follow changes in food and movement before turning to the farming cases in 7. | Reconcile the numeric start and displayed BCE range. Compare two regional records across the Younger Dryas and the transition that followed. Separate evidence for changing food choices from claims about the origin of farming. | `Blocked` | — |

### Chapter 3 · Iron Age societies and classical foundations

| Production order | Lesson | Spine position | Teaching focus | Production dependencies or review needed | Status | PR / optional references |
| ---: | --- | ---: | --- | --- | --- | --- |
| 200 | `lesson.africa.bantu-language-dispersals` — Bantu-Language Dispersals | 25 | Explain why languages, people and techniques spread at different rates. | Check route and date ranges against linguistic, archaeological and population evidence. Show local exchange and adaptation. Test whether one long account can sustain the later Swahili and Great Zimbabwe connections. | `Blocked` | — |
| 210 | `lesson.iron-age.technology-and-states` — Iron, Farming, and New States | 26 | Compare the spread of iron in two regions and what changed for farmers and rulers. | After lesson 24 merges. | `Ready` | — |
| 220 | `lesson.mesoamerica.olmec-world` — Olmec Centers and Mesoamerican Exchange | 27 | Trace exchange through objects at Gulf Coast centers while testing the limits of claims about influence. | — | `Complete` | [PR #123](https://github.com/dev-vibe/chronos-learning/pull/123) |
| 230 | `lesson.alphabets.mediterranean-transmission` — Alphabets Across the Mediterranean | 28 | Follow one sign as neighboring writers adapt it to the sounds of another language. | — | `Complete` | [PR #125](https://github.com/dev-vibe/chronos-learning/pull/125) |
| 240 | `lesson.china.zhou-mandate-and-order` — Zhou Rule and the Mandate of Heaven | 29 | Ask how a new dynasty could defend a conquest using the idea of conditional rule. | — | `Complete` | [PR #127](https://github.com/dev-vibe/chronos-learning/pull/127) |
| 250 | `lesson.levant.israel-judah-evidence` — Israel, Judah, Text, and Archaeology | 30 | Compare what different kinds of evidence can tell us about the two kingdoms. | Build an evidence table separating archaeology, contemporary external inscriptions, biblical texts and later interpretation. Mark which reconstructions of the two kingdoms remain disputed. | `Blocked` | — |
| 260 | `lesson.iran.zoroastrian-traditions` — Zoroastrian Traditions and Iranian Worlds | 31 | Make the dating problem itself part of the history of the tradition. | Prepare the dedicated chronology brief. Distinguish possible dates for Zarathustra, the surviving texts and later imperial practice. Agree how to show the uncertainty. | `Blocked` | — |
| 270 | `lesson.assyria.empire-and-deportation` — Assyria: Empire, Administration, and Deportation | 32 | Connect an imperial order to the people moved by it. Compare administrative records with royal images. | — | `Complete` | [PR #126](https://github.com/dev-vibe/chronos-learning/pull/126) |
| 280 | `lesson.greece.epic-law-and-public-argument` — From Epic Tradition to Public Argument | 33 | Compare the authority of a poem, a written law and a claim open to public challenge. | — | `Complete` | [PR #128](https://github.com/dev-vibe/chronos-learning/pull/128) |
| 290 | `lesson.india.vedic-upanishadic-inquiry` — Vedic Traditions and Upanishadic Questions | 34 | Follow a question about ritual, action and selfhood into the Upanishads. | — | `Ready` | — |
| 300 | `lesson.greece.polis-citizenship-exclusion` — The Greek Polis: Citizenship and Exclusion | 35 | Compare who could participate in two cities, including the people whose labor made participation possible. | — | `Ready` | — |
| 310 | `lesson.india.buddhist-jain-challenges` — Buddhist and Jain Challenges | 36 | Compare answers to suffering and liberation that challenged earlier sources of authority. | — | `Ready` | — |
| 320 | `lesson.china.confucian-daoist-legalist-debates` — Hundred Schools: Competing Ways to Order Society | 37 | Compare rival answers to one problem of government and trace their later use. | — | `Ready` | — |
| 330 | `lesson.persia.achaemenid-empire` — The Achaemenid Persian Empire | 38 | Follow a provincial obligation along imperial roads to see how local authority worked. | — | `Ready` | — |
| 340 | `lesson.rome.republic-and-expansion` — The Roman Republic and Mediterranean Expansion | 39 | Connect Mediterranean conquest and slavery to conflict over power within the Republic. | — | `Ready` | — |
| 350 | `lesson.greece.socrates-plato-and-good-life` — Socrates and Plato: How Should We Live? | 40 | Use the trial of Socrates to ask who could judge the good life and how Plato kept the argument alive. | — | `Ready` | — |

### Chapter 4 · Continental empires and belief networks

| Production order | Lesson | Spine position | Teaching focus | Production dependencies or review needed | Status | PR / optional references |
| ---: | --- | ---: | --- | --- | --- | --- |
| 360 | `lesson.hellenistic.connected-world` — Alexander's Conquests and a Hellenistic World | 41 | Trace a consequence of conquest into a successor city. Include local choices and unequal power. | — | `Ready` | — |
| 370 | `lesson.greece.aristotle-and-hellenistic-schools` — Aristotle and the Hellenistic Schools | 42 | Compare how the schools organized inquiry and advised people living under larger kingdoms. | — | `Ready` | — |
| 380 | `lesson.india.maurya-and-ashoka` — The Mauryan Empire and Ashoka | 43 | Read an edict beside the consequences of conquest. Ask what a ruler could change by inscription. | — | `Ready` | — |
| 390 | `lesson.china.qin-unification` — Qin Unification and Its Costs | 44 | Weigh common standards against the labor and coercion required to impose them. | — | `Ready` | — |
| 400 | `lesson.china.han-state-and-silk-roads` — The Han State and Early Silk Roads | 45 | Connect a frontier decision to the movement of people, goods and ideas. | — | `Ready` | — |
| 410 | `lesson.china.han-confucian-imperial-synthesis` — Han Synthesis: Classics, Statecraft, and Empire | 46 | Show how rulers and scholars chose texts that shaped education and government. | — | `Ready` | — |
| 420 | `lesson.rome.mediterranean-empire` — Rome's Mediterranean Empire | 47 | Compare the obligations and opportunities of people living in two parts of the empire. | — | `Ready` | — |
| 430 | `lesson.mesoamerica.teotihuacan-metropolis` — Teotihuacan: A Mesoamerican Metropolis | 48 | Use apartment compounds and trade goods to infer how a city worked and where the evidence runs out. | — | `Ready` | — |
| 440 | `lesson.christianity.jesus-and-early-movement` — Jesus and the Early Christian Movement | 49 | Distinguish the setting of Roman Judea, the testimony of early texts and the beliefs of different communities. | — | `Active` | — |
| 450 | `lesson.judaism.rabbinic-argument-and-diaspora` — Rabbinic Argument and Life After the Temple | 50 | Trace a disagreement through the institutions that sustained Jewish life after the Temple. | After lesson 30 merges. | `Ready` | — |
| 460 | `lesson.africa.aksum-red-sea` — Aksum and the Red Sea World | 51 | Use coins and port connections to explain how Aksum exercised power across the Red Sea. | — | `Active` | — |
| 470 | `lesson.knowledge.paper-numbers-and-administration` — Paper, Numbers, and Durable Knowledge | 52 | Trace paper and place value along separate timelines before comparing how institutions carried knowledge. | — | `Active` | — |
| 480 | `lesson.india.classical-debate-logic-and-knowledge` — Debate, Logic, and Knowledge in Classical India | 53 | Follow one disputed claim through competing tests of reliable knowledge. | — | `Active` | — |
| 490 | `lesson.iran-rome.frontier-empires` — Sasanian Iran and the Roman East | 54 | Examine a frontier community where imperial rivalry and trade operated together. | — | `Active` | — |
| 500 | `lesson.rome.crisis-and-reconfiguration` — Roman Crisis and Regional Reconfiguration | 55 | Explain the different paths of eastern and western Roman government and what outlasted a change of ruler. | — | `Active` | — |
| 510 | `lesson.mesoamerica.classic-maya` — Classic Maya Cities and Knowledge | 56 | Compare inscriptions and archaeology from different courts to show how political outcomes varied. | — | `Active` | — |
| 520 | `lesson.christianity.imperial-church` — Christianity and Imperial Power | 57 | Compare legal toleration, imperial patronage and doctrinal disputes as separate developments. | — | `Active` | — |

### Chapter 5 · Religious empires and regional change

| Production order | Lesson | Spine position | Teaching focus | Production dependencies or review needed | Status | PR / optional references |
| ---: | --- | ---: | --- | --- | --- | --- |
| 530 | `lesson.byzantium.justinian-law-and-empire` — Justinian's Byzantium: Law, Building, and War | 58 | Trace the ambitions of Justinian through law, building and the costs of reconquest. | — | `Active` | — |
| 540 | `lesson.disease.first-plague-pandemic` — The First Plague Pandemic | 59 | Distinguish what survives of the pathogen from estimates of its effects. | Compare evidence for the pathogen and its spread with competing mortality and social impact estimates. Identify what can be said for specific regions. | `Blocked` | — |
| 550 | `lesson.islam.origins-and-community` — The Origins of Islam | 60 | Distinguish early sources, revelation in Islamic tradition and later accounts of the first community. | — | `Active` | — |
| 560 | `lesson.india.bhakti-sufi-devotional-worlds` — Bhakti, Sufi, and Devotional Worlds | 61 | Trace devotional ideas beyond formal schools into local language and practice. | Choose dated devotional voices and places. Check what evidence of contact supports comparison across traditions and whether the long span fits a single lesson. | `Blocked` | — |
| 570 | `lesson.indian-ocean.monsoon-network` — The Monsoon Indian Ocean | 62 | Follow a voyage timed by seasonal winds and ask who depended on the return trip. | — | `Active` | — |
| 580 | `lesson.japan.buddhism-and-court-state` — Buddhism and the Japanese Court State | 63 | Show how writing and Buddhist institutions traveled and changed at the Japanese court. | — | `Active` | — |
| 590 | `lesson.china.tang-cosmopolitan-empire` — Tang China and a Cosmopolitan Empire | 64 | Connect the movement of people into Tang cities with the opportunities and tensions of empire. | — | `Active` | — |
| 600 | `lesson.caliphates.expansion-and-governance` — Caliphates: Expansion, Rule, and Diversity | 65 | Distinguish political conquest, taxation and the pace of religious change. | — | `Active` | — |
| 610 | `lesson.west-africa.ghana-and-sahara` — Ghana and Trans-Saharan Exchange | 66 | Explain how Sahelian rulers used their position in the gold and salt trade. | — | `Active` | — |
| 620 | `lesson.baghdad.abbasid-knowledge-networks` — Baghdad and Abbasid Knowledge Networks | 67 | Trace a translation through its patrons, translators and readers across connected institutions. | — | `Active` | — |
| 630 | `lesson.north-atlantic.viking-mobility` — Viking-Age Mobility and Exchange | 68 | Use one crossing to distinguish trade, settlement, raiding and enslavement. Establish the earlier North Atlantic contact needed in 94. | — | `Active` | — |
| 640 | `lesson.islam.reason-revelation-and-law` — Reason, Revelation, and Law in Islamic Worlds | 69 | Follow a disputed question from translation into arguments about reason, law and revelation. | — | `Active` | — |
| 650 | `lesson.southeast-asia.khmer-water-and-power` — Khmer States, Water, and Angkor | 70 | Read Angkor’s water landscape alongside evidence for government and worship. | — | `Active` | — |
| 660 | `lesson.pacific.polynesian-voyaging` — Polynesian Voyaging and Settlement | 71 | Explain how voyagers navigated and settled distant islands. | Check island-specific settlement ranges and route uncertainty, especially for Aotearoa. Distinguish evidence of arrival from evidence of navigation. | `Blocked` | — |

### Chapter 6 · Post-classical networks and crises

| Production order | Lesson | Spine position | Teaching focus | Production dependencies or review needed | Status | PR / optional references |
| ---: | --- | ---: | --- | --- | --- | --- |
| 670 | `lesson.persianate.poetry-philosophy-and-statecraft` — Persianate Philosophy, Poetry, and Statecraft | 72 | Show how ideas traveled through a shared literary language across political borders. | Select a traceable text or institution across regions. Resolve overlap with 61, 67 and 69 and identify the distinct handoff to 90. | `Blocked` | — |
| 680 | `lesson.north-america.mississippian-cities` — Mississippian Cities and Cahokia | 73 | Use the scale of Cahokia’s mounds and food supply to ask how people sustained a city. | — | `Active` | — |
| 690 | `lesson.china.song-commercial-revolution` — Song China's Commercial Revolution | 74 | Connect urban trade and state finance through a payment made on paper. | — | `Active` | — |
| 700 | `lesson.china.song-neo-confucian-renewal` — Song Neo-Confucian Renewal | 75 | Show how a response to rival teachings changed what students studied and how they were examined. | — | `Active` | — |
| 710 | `lesson.europe.lords-churches-and-towns` — Lords, Churches, and Growing Towns | 76 | Follow one local obligation from farm to town. Check how it varied elsewhere in Europe. | — | `Active` | — |
| 720 | `lesson.east-africa.swahili-coast` — The Swahili Coast and Indian Ocean Cities | 77 | Connect coastal communities to the longer language history in 25 while showing local agency in ocean trade. | After lesson 25 merges. | `Ready` | — |
| 730 | `lesson.medieval.faith-reason-and-schools` — Faith, Reason, and the Medieval Schools | 78 | Follow an argument across languages and into a university dispute. | — | `Active` | — |
| 740 | `lesson.mediterranean.crusades-and-contact` — The Crusades and Mediterranean Contact | 79 | Compare accounts from different communities of conquest, religious war and continued exchange. | — | `Active` | — |
| 750 | `lesson.southern-africa.great-zimbabwe` — Great Zimbabwe and Southern African Exchange | 80 | Use material evidence of local authority and exchange. Revisit the regional diversity introduced in 25. | After lesson 25 merges. | `Ready` | — |
| 760 | `lesson.japan.warrior-rule` — Warrior Rule in Medieval Japan | 81 | Trace a land dispute through the competing claims of court and warrior authorities. | — | `Active` | — |
| 770 | `lesson.india.delhi-sultanate` — The Delhi Sultanate | 82 | Examine how military newcomers built durable rule amid regional opposition. | — | `Active` | — |
| 780 | `lesson.mongols.conquest-and-exchange` — The Mongol Empire: Conquest and Exchange | 83 | Explain how conquest could destroy communities and reshape the routes between them. | — | `Active` | — |
| 790 | `lesson.west-africa.mali-and-mansa-musa` — Mali, Mansa Musa, and a Scholarly Sahel | 84 | Follow the connections between gold, pilgrimage, state power and scholarship in the Sahel. | — | `Active` | — |
| 800 | `lesson.ottomans.frontier-to-empire` — The Ottoman Rise | 85 | Trace how frontier rulers built the forces and alliances used to take Constantinople. | — | `Active` | — |
| 810 | `lesson.mesoamerica.tenochtitlan-and-tribute` — Tenochtitlan and the Mexica Tribute Empire | 86 | Ask who supplied an island capital and what tribute meant to an allied or subject town. | — | `Active` | — |
| 820 | `lesson.disease.black-death` — The Black Death Across Connected Worlds | 87 | Compare evidence for disease routes and local mortality. Mark uncertainties in proposed origins. | — | `Active` | — |
| 830 | `lesson.china.ming-reconstruction-and-voyages` — Ming Reconstruction and Zheng He's Voyages | 88 | Place Zheng He’s voyages in existing trading networks and explain the choices behind them. | — | `Active` | — |
| 840 | `lesson.andes.inca-road-empire` — The Inca Road Empire | 89 | Follow a shipment between Andean storehouses to show how roads and labor supported rule. | — | `Active` | — |

### Chapter 7 · Oceanic contact and early modern empires

| Production order | Lesson | Spine position | Teaching focus | Production dependencies or review needed | Status | PR / optional references |
| ---: | --- | ---: | --- | --- | --- | --- |
| 850 | `lesson.europe.renaissance-and-humanism` — Renaissance Humanism and Patronage | 90 | Trace one borrowed work through its intermediaries, urban readers and patrons. | After lesson 72 merges. | `Ready` | — |
| 860 | `lesson.oceans.african-and-asian-route-building` — Portuguese Route Building in African and Asian Seas | 91 | Follow a fortified trading post into a network where local merchants already held power. | — | `Active` | — |
| 870 | `lesson.printing.print-revolution` — Printing and a New Information Scale | 92 | Distinguish earlier East Asian printing practices from changes in European production and readership. | — | `Active` | — |
| 880 | `lesson.ottomans.imperial-crossroads` — The Ottoman Imperial Crossroads | 93 | Examine how officials governed different communities and managed imperial routes after 1453. | — | `Active` | — |
| 890 | `lesson.atlantic.columbus-and-sustained-contact` — Columbus’s Voyages and Sustained Atlantic Contact | 94 | Explain what made Atlantic contact sustained after earlier Norse voyages. Include Indigenous choices and consequences. | After lesson 68 merges. | `Ready` | — |
| 900 | `lesson.columbian-exchange.people-plants-pathogens` — The Columbian Exchange | 95 | Trace two exchanges across the Atlantic and compare their unequal effects. | — | `Active` | — |
| 910 | `lesson.atlantic.slavery-system` — The Atlantic Slave Trade Becomes a System | 96 | Begin with global precedents and African political contexts. Explain the distinctive scale, hereditary racialization and plantation demand of the Atlantic system. Reserve life under that system for 110. | — | `Active` | — |
| 920 | `lesson.science.observation-and-cosmos` — A New Cosmos from Observation and Calculation | 97 | Connect a disputed observation to its instruments, mathematical inheritances and the people who could test it. | — | `Active` | — |
| 930 | `lesson.iran.safavid-state` — Safavid Iran and a Shi'a State | 98 | Connect Safavid religious institutions, art and imperial rivalry. | — | `Active` | — |
| 940 | `lesson.christianity.reformations` — Christian Reformations and Religious Conflict | 99 | Compare how print, church reform and state power changed one dispute. | — | `Active` | — |
| 950 | `lesson.americas.conquest-mexico` — Allies, Disease, and the Conquest of Mexico | 100 | Compare Indigenous and Spanish accounts of alliances, disease and siege. Explain the stakes for different allies. | — | `Active` | — |
| 960 | `lesson.americas.conquest-andes` — Civil War, Disease, and the Conquest of the Inca Empire | 101 | Distinguish the succession struggle, epidemic disruption, invasion and continued Indigenous resistance. | — | `Active` | — |
| 970 | `lesson.india.mughal-empire` — The Mughal Empire and Akbar's Court | 102 | Follow a tax demand from the Mughal court to local intermediaries. | — | `Active` | — |
| 980 | `lesson.global.silver-and-manila-galleons` — Silver, Manila, and the First Global Trade Circuit | 103 | Define the geographic reach of the silver circuit and test the title’s claim of priority against earlier networks. | — | `Active` | — |
| 990 | `lesson.japan.tokugawa-order` — Tokugawa Order and Controlled Connections | 104 | Show how officials managed specific connections and who retained access to trade. | — | `Active` | — |

### Chapter 8 · States, science and Atlantic economies

| Production order | Lesson | Spine position | Teaching focus | Production dependencies or review needed | Status | PR / optional references |
| ---: | --- | ---: | --- | --- | --- | --- |
| 1000 | `lesson.russia.land-empire` — Russia Becomes a Eurasian Land Empire | 105 | Trace a fur obligation across Siberia and account for the communities drawn into imperial rule. | — | `Active` | — |
| 1010 | `lesson.science.experimental-networks` — Experimental Science and Knowledge Networks | 106 | Trace a claim from collection through experiment and correspondence. Identify whose work and access mattered. | — | `Active` | — |
| 1020 | `lesson.states.taxation-war-and-constitutions` — Taxation, War, and Constitutional States | 107 | Ask who could approve the taxes needed for war and what happened when they refused. | — | `Active` | — |
| 1030 | `lesson.west-africa.states-and-atlantic-trade` — West African States in an Atlantic Age | 108 | Compare the choices of two West African states facing Atlantic demand for captives. | — | `Active` | — |
| 1040 | `lesson.china.qing-expansion` — Qing Expansion and a Multiethnic Empire | 109 | Trace the terms of rule on a Qing frontier and how communities negotiated them. | — | `Active` | — |
| 1050 | `lesson.atlantic.plantations-and-middle-passage` — Plantations, the Middle Passage, and Resistance | 110 | Center captivity, the Middle Passage, plantation regimes, diaspora, survival and revolt. Build on the system explained in 96. | After lesson 96 merges. | `Ready` | — |
| 1060 | `lesson.enlightenment.reason-rights-and-limits` — Enlightenment Arguments: Reason, Rights, and Limits | 111 | Test a claim about universal rights against an exclusion and a contemporary challenge. | — | `Active` | — |
| 1070 | `lesson.global.seven-years-war` — The Seven Years' War: A Global Imperial Conflict | 112 | Follow a wartime decision across two theaters and into the struggle over who should pay. | — | `Active` | — |
| 1080 | `lesson.america.revolution-and-constitution` — The American Revolution and a Contested Constitution | 113 | Compare constitutional bargaining with consequences for enslaved people and Indigenous sovereignty. | — | `Active` | — |
| 1090 | `lesson.pacific.encounters-and-settler-claims` — Pacific Encounters and Settler Claims | 114 | Pair voyaging records with Indigenous diplomacy. Distinguish navigation, encounter and claims to land. | After lesson 71 merges. | `Ready` | — |

### Chapter 9 · Revolutions, industry and emancipation

| Production order | Lesson | Spine position | Teaching focus | Production dependencies or review needed | Status | PR / optional references |
| ---: | --- | ---: | --- | --- | --- | --- |
| 1100 | `lesson.india.company-rule-and-rebellion` — Company Rule and Rebellion in India | 115 | Connect company revenue, rebellion and the transfer of rule to the Crown. | — | `Active` | — |
| 1110 | `lesson.industry.coal-steam-and-factories` — Coal, Steam, and Factories | 116 | Explain why coal, capital, labor and textile production came together in particular places. | — | `Active` | — |
| 1120 | `lesson.abolition.emancipation-and-afterlives` — Abolition, Emancipation, and Their Afterlives | 117 | Connect Quaker and evangelical Protestant organizing with Black abolitionism, enslaved resistance and revolution, allied traditions and state enforcement. Track coercion after emancipation. | After lessons 96 and 110 merge. | `Ready` | — |
| 1130 | `lesson.settler-empires.land-and-dispossession` — Settler Empires: Land and Dispossession | 118 | Compare treaties, dispossession and resistance in two settings. Identify who could enforce each claim. | — | `Active` | — |
| 1140 | `lesson.france.revolution` — The French Revolution | 119 | Connect the fiscal crisis to rival claims about who spoke for France. | — | `Active` | — |
| 1150 | `lesson.haiti.revolution-and-emancipation` — The Haitian Revolution and Emancipation | 120 | Follow enslaved revolutionaries from the struggle for freedom to an independent state. | — | `Active` | — |
| 1160 | `lesson.health.vaccination-and-public-health` — Vaccination and Public Health | 121 | Compare the evidence and public cooperation required by two public health measures. | — | `Active` | — |
| 1170 | `lesson.napoleon.war-law-and-empire` — Napoleon: War, Law, and Empire | 122 | Trace a legal reform and a cost of occupation in a conquered territory. | — | `Active` | — |
| 1180 | `lesson.industry.factory-labor-and-capital` — Factory Labor and Industrial Capital | 123 | Use the factory clock to examine wages, discipline, family work and organization. | — | `Active` | — |
| 1190 | `lesson.latin-america.independence` — Independence and New States in Latin America | 124 | Compare who gained political authority and who remained excluded after independence. | — | `Active` | — |
| 1200 | `lesson.nationalism.1848-and-new-politics` — 1848 and New National Politics | 125 | Use 1848 to test competing political aims and compare outcomes before and after the revolutions. | — | `Active` | — |
| 1210 | `lesson.china.opium-war-and-treaty-system` — The Opium War and the Treaty System | 126 | Trace how commercial pressure and military force changed control of a treaty port. | — | `Active` | — |
| 1220 | `lesson.china.taiping-and-qing-crisis` — The Taiping War and the Qing Crisis | 127 | Explain how a civil war challenged Qing rule and changed the power of local armies. | — | `Active` | — |
| 1230 | `lesson.japan.meiji-transformation` — The Meiji Transformation | 128 | Follow the political costs of forced opening into institutional and industrial reform. | — | `Active` | — |
| 1240 | `lesson.united-states.civil-war-and-emancipation` — Civil War, Emancipation, and Reconstruction | 129 | Connect slavery and secession to wartime emancipation and contested citizenship. | — | `Active` | — |

### Chapter 10 · Mass society and high imperialism

| Production order | Lesson | Spine position | Teaching focus | Production dependencies or review needed | Status | PR / optional references |
| ---: | --- | ---: | --- | --- | --- | --- |
| 1250 | `lesson.environment.fossil-energy-and-planetary-change` — Fossil Energy and Planetary Change | 130 | Trace the growth of fossil energy from extraction to measurable environmental consequences. | — | `Active` | — |
| 1260 | `lesson.rights.womens-movements` — Women's Movements and Political Rights | 131 | Compare campaigns over education, property or voting rights in different settings. | — | `Active` | — |
| 1270 | `lesson.networks.rail-telegraph-and-canals` — Railways, Telegraphs, and Canals | 132 | Track a message and a shipment along the same route to show who gained time and access. | — | `Active` | — |
| 1280 | `lesson.society.urbanization-and-mass-migration` — Urbanization and Mass Migration | 133 | Follow a migrant household through work, exclusion and ties to home. | — | `Active` | — |
| 1290 | `lesson.science.evolution-germs-and-modern-medicine` — Evolution, Germs, and Modern Medicine | 134 | Distinguish evolution, germ theory and medical practice. Show how evidence differed from political misuse. | — | `Active` | — |
| 1300 | `lesson.politics.labor-socialism-and-mass-parties` — Labor, Socialism, and Mass Parties | 135 | Compare what a union and a political party could do about the same workplace problem. | — | `Active` | — |
| 1310 | `lesson.industry.steel-electricity-and-corporations` — Steel, Electricity, and Corporate Industry | 136 | Trace how new materials, research and large companies changed the scale of production. | — | `Active` | — |
| 1320 | `lesson.imperialism.high-imperial-rule` — High Imperialism and Colonial Rule | 137 | Trace how technology, extraction and racial ideology interacted with rival states and local choices. | — | `Active` | — |
| 1330 | `lesson.imperialism.african-resistance-and-state-change` — African Resistance and State Change | 138 | Compare African diplomacy, resistance and political reorganization under colonial pressure. | — | `Active` | — |
| 1340 | `lesson.latin-america.export-economies-and-revolution` — Latin American Export Economies and Revolution | 139 | Link commodity exports and unequal power to demands for political change. | — | `Active` | — |
| 1350 | `lesson.asia.empire-and-resistance` — Asian Empires, Reform, and Resistance | 140 | Compare responses to imperial pressure across Asia. Keep the Chinese Republic case distinct for 142. | — | `Active` | — |
| 1360 | `lesson.japan.imperial-power` — Japan Becomes an Imperial Power | 141 | Show how Japan acquired colonies and what annexation meant for people in Korea. | — | `Active` | — |
| 1370 | `lesson.china.reform-republic-and-new-culture` — Reform, Republic, and New Culture in China | 142 | Trace competing projects for rebuilding China from Qing reform through the New Culture debates. | — | `Active` | — |

### Chapter 11 · World wars and competing orders

| Production order | Lesson | Spine position | Teaching focus | Production dependencies or review needed | Status | PR / optional references |
| ---: | --- | ---: | --- | --- | --- | --- |
| 1380 | `lesson.world-war-one.causes-and-crisis` — Why the First World War Began | 143 | Distinguish the trigger at Sarajevo from earlier tensions and the decisions that widened war. | — | `Active` | — |
| 1390 | `lesson.world-war-one.global-industrial-war` — The First World War as Global Industrial War | 144 | Connect a front to the people, colonial resources and industrial systems that sustained it. | — | `Active` | — |
| 1400 | `lesson.ottoman.genocide-and-collapse` — Armenian Genocide and Ottoman Collapse | 145 | Pair Armenian testimony with records of deportation and killing. Select evidence suitable for young readers. | — | `Active` | — |
| 1410 | `lesson.russia.revolution-and-soviet-state` — The Russian Revolution and the Soviet State | 146 | Follow wartime demands through revolution, civil war and the creation of the Soviet state. | — | `Active` | — |
| 1420 | `lesson.disease.influenza-pandemic` — The Influenza Pandemic | 147 | Compare wartime mobility, public health responses and unequal losses. | — | `Active` | — |
| 1430 | `lesson.postwar.versailles-mandates-and-league` — Versailles, Mandates, and the League | 148 | Test a claim of self-determination against a border settlement and a mandate. | — | `Active` | — |
| 1440 | `lesson.anticolonial.nationalism-between-wars` — Anticolonial Nationalism Between the Wars | 149 | Compare different ways anticolonial movements made claims on the postwar settlement. | — | `Active` | — |
| 1450 | `lesson.dictatorships.fascism-nazism-and-stalinism` — Fascism, Nazism, and Stalinism | 150 | Compare specific tools of rule while distinguishing ideologies, institutions, targets and outcomes. | — | `Active` | — |
| 1460 | `lesson.economy.great-depression` — The Great Depression | 151 | Trace the movement of a financial shock from banks to work and government. | — | `Active` | — |
| 1470 | `lesson.japan.empire-and-war-in-china` — Japanese Empire and War in China | 152 | Begin the war in East Asia on its own timeline. Use careful survivor-centered evidence for Nanjing. | — | `Active` | — |
| 1480 | `lesson.holocaust.persecution-to-genocide` — The Holocaust: Persecution to Genocide | 153 | Pair survivor testimony with records of persecution and murder. Preserve individual lives and agency. | — | `Active` | — |
| 1490 | `lesson.world-war-two.global-war` — The Second World War as a Global War | 154 | Link decisions across theaters and show what occupation and resistance meant for civilians. | — | `Active` | — |
| 1500 | `lesson.world-war-two.science-production-and-home-fronts` — Science, Production, and Home Fronts | 155 | Connect military outcomes to production, rationing, research and forced labor. | — | `Active` | — |
| 1510 | `lesson.postwar.un-and-global-economic-order` — The United Nations and a Postwar Economic Order | 156 | Compare the powers promised to postwar institutions with the limits built into them. | — | `Active` | — |
| 1520 | `lesson.nuclear.hiroshima-nagasaki-and-nuclear-age` — Hiroshima, Nagasaki, and the Nuclear Age | 157 | Examine the bombings, civilian harm and decisions at the end of the war. | Review the August timeline, civilian testimony and competing explanations of surrender. Separate documented decisions from counterfactual claims and check age suitability. | `Blocked` | — |

### Chapter 12 · Decolonization and an interdependent world

| Production order | Lesson | Spine position | Teaching focus | Production dependencies or review needed | Status | PR / optional references |
| ---: | --- | ---: | --- | --- | --- | --- |
| 1530 | `lesson.food.green-revolution` — The Green Revolution and the Politics of Food | 158 | Compare crop yields with costs to farmers, water supplies and land. | — | `Active` | — |
| 1540 | `lesson.digital.computers-networks-and-web` — Computers, Networks, and the World Wide Web | 159 | Distinguish computing, network connections and the web through the problems each solved. | — | `Active` | — |
| 1550 | `lesson.china.revolution-and-peoples-republic` — The Chinese Revolution and the People's Republic | 160 | Trace how the civil war shaped the political settlement on the mainland and in Taiwan. | — | `Active` | — |
| 1560 | `lesson.cold-war.nuclear-bipolar-order` — The Cold War and a Nuclear Bipolar Order | 161 | Connect a local political choice to competing aid, alliance and security systems. | — | `Active` | — |
| 1570 | `lesson.korea.division-and-war` — Korea: Division and War | 162 | Begin with Korea’s division and track how local choices and outside intervention shaped the war. | — | `Active` | — |
| 1580 | `lesson.decolonization.asia-africa-and-caribbean` — Decolonization Across Asia, Africa, and the Caribbean | 163 | Compare negotiated independence and armed struggle, leaving space for the cases in 165 and 166. | — | `Active` | — |
| 1590 | `lesson.rights.civil-rights-and-global-freedom-struggles` — Civil Rights and Global Freedom Struggles | 164 | Follow a tactic or argument across two rights movements and show how local aims differed. | — | `Active` | — |
| 1600 | `lesson.cold-war.vietnam-and-third-world` — Vietnam, Decolonization, and Cold War | 165 | Follow Vietnamese struggles over independence and division into regional war. | — | `Active` | — |
| 1610 | `lesson.south-asia.independence-and-partition` — Independence and Partition in South Asia | 166 | Pair political decisions about Partition with evidence of migration and loss. | — | `Active` | — |
| 1620 | `lesson.israel-palestine.1948-war-and-displacement` — The 1948 War, Israel, and Palestinian Displacement | 167 | Connect partition and war to statehood, displacement and conflicting memories. | Review terminology, maps and accounts of partition, Israeli independence, regional war, Palestinian flight and expulsion, the Nakba and the refugee crisis. Check how the different memories are presented. | `Blocked` | — |
| 1630 | `lesson.south-africa.apartheid-ends` — Ending Apartheid in South Africa | 168 | Connect resistance and international pressure to negotiations and the transition to elections. | — | `Active` | — |
| 1640 | `lesson.china.maoist-transformation-and-cultural-revolution` — Maoist Transformation and the Cultural Revolution | 169 | Distinguish the aims and consequences of successive campaigns using evidence from ordinary lives. | — | `Active` | — |
| 1650 | `lesson.environment.modern-environmentalism` — Modern Environmentalism and Climate Evidence | 170 | Follow environmental measurements into public argument and collective action. | — | `Active` | — |
| 1660 | `lesson.middle-east.wars-oil-and-regional-order` — Middle East Wars, Oil, and Regional Order | 171 | Link regional struggles to energy markets and international intervention. | Set boundaries with 167 and 175. Review the maps, identities and period terminology, and select cases that distinguish regional decisions from superpower and oil politics. | `Blocked` | — |
| 1670 | `lesson.space.space-race-and-earth-view` — The Space Race and the View of Earth | 172 | Connect a milestone in space exploration to military competition and scientific discovery. | — | `Active` | — |
| 1680 | `lesson.cold-war.cuban-missile-crisis` — The Cuban Missile Crisis | 173 | Reconstruct the choices open to Cuban, Soviet and US decision makers as the crisis unfolded. | — | `Active` | — |
| 1690 | `lesson.globalization.production-finance-and-inequality` — Globalization: Production, Finance, and Inequality | 174 | Trace one product through production and finance to see who carried the risks. | — | `Active` | — |
| 1700 | `lesson.iran.revolution-and-political-islam` — The Iranian Revolution and Political Islam | 175 | Follow the changing alliances of the Iranian Revolution and the creation of the Islamic Republic. | After lesson 171 merges. | `Ready` | — |
| 1710 | `lesson.cold-war.1989-and-soviet-collapse` — 1989 and the Soviet Collapse | 176 | Distinguish the events of 1989 from the later dissolution of the Soviet Union. | — | `Active` | — |
| 1720 | `lesson.health.hiv-aids-pandemic` — The HIV/AIDS Pandemic | 177 | Connect stigma and activism to who could gain access to treatment. | — | `Active` | — |
| 1730 | `lesson.climate.climate-crisis-and-global-response` — The Climate Crisis and Global Response | 178 | Distinguish attribution, exposure and policy responses. Respect the roster’s 2025 endpoint. | — | `Active` | — |
| 1740 | `lesson.genocide.rwanda-balkans-and-response` — Rwanda, the Balkans, and International Response | 179 | Compare international commitments with responses to mass violence. | Review the comparison of Rwanda and the former Yugoslavia. Distinguish perpetrators, victims, legal findings and international responses. Select age-appropriate testimony. | `Blocked` | — |
| 1750 | `lesson.digital.platforms-divides-and-ai` — Platforms, Digital Divides, and AI | 180 | Ask how access to digital tools shifts power over information. | Decide which developments have enough historical distance to include. Resolve the scope of gene editing alongside platforms and AI, and set a dated evidence cutoff. | `Blocked` | — |
| 1760 | `lesson.security.september-11-and-war-on-terror` — September 11 and the War on Terror | 181 | Trace the consequences of attacks and government choices across regions. | Separate the attacks from the distinct decisions and stated grounds for war in Afghanistan and Iraq. Review regional perspectives, civilian harm and the 2021 endpoint. | `Blocked` | — |
| 1770 | `lesson.economy.global-financial-crisis` — The Global Financial Crisis | 182 | Trace how housing credit and banking ties spread losses across borders. | — | `Active` | — |
| 1780 | `lesson.middle-east.arab-uprisings` — Arab Uprisings and Diverging Outcomes | 183 | Compare how similar protests led to different outcomes. | Choose contrasting national cases and check the end date. Assess the evidence for shared pressures, state responses and the role of digital media. | `Blocked` | — |
| 1790 | `lesson.health.covid-pandemic` — The COVID-19 Pandemic | 184 | Show how incomplete evidence and unequal access shaped a shared crisis. | Check the 2019–23 boundary and distinguish evidence available at the time from later findings. Review regional comparisons, uneven access and unresolved questions. | `Blocked` | — |
| 1800 | `lesson.history.new-evidence-changes-the-past` — New Evidence Changes How We Know the Past | 185 | Return to the opening question of how we know about the distant past. | Choose documented cases of a historical interpretation changing with evidence. Check what each method established, how uncertainty survived and how the comparison returns to lesson 1. | `Blocked` | — |

## Completed reference lessons in the approved segment

| Lesson | Spine position | Evidence of completion | Notes |
| --- | ---: | --- | --- |
| `lesson.humans.homo-sapiens-origins` — Our Species Begins in Africa | 1 | [ASH-72](https://linear.app/ashs-workshop/issue/ASH-72/rebuild-and-publish-our-species-begins-in-africa) · [PR #18 merged](https://github.com/dev-vibe/chronos-learning/pull/18) | Clean-slate rebuild approved and merged 2026-07-26 after the ASH-69 preview was rejected. Decision packet in `docs/research/homo-sapiens-origins.md`. |
| `lesson.humans.migrations-and-interbreeding` — Migrations, Encounters, and Ancient DNA | 2 | [ASH-73](https://linear.app/ashs-workshop/issue/ASH-73/research-and-publish-migrations-encounters-and-ancient-dna) · [PR #19 merged](https://github.com/dev-vibe/chronos-learning/pull/19) | Spine position 2 published 2026-07-27. Decision packet in `docs/research/migrations-and-ancient-dna.md`. |
| `lesson.uruk.first-city` — Uruk: Life in an Early City | 11 | Merged responsive Learn loop and supporting media work | First complete vertical slice and migration reference; not a universal content template. |
| `lesson.writing.early-systems` — From Marks to Proto-Cuneiform | 12 | [ASH-63](https://linear.app/ashs-workshop/issue/ASH-63/publish-early-writing-systems-and-prove-the-reusable-learn-pipeline) · [PR #8 merged](https://github.com/dev-vibe/chronos-learning/pull/8) | Second approved reference proving the reusable content, media, completion, and recovery pipeline. |
| `lesson.farming.settlements` — Farming and Settlements | 8 | [ASH-70](https://linear.app/ashs-workshop/issue/ASH-70/research-and-publish-farming-and-settlements) · [PR #15 merged](https://github.com/dev-vibe/chronos-learning/pull/15) | Revision 2 approved 2026-07-21 and merged 2026-07-26 after the first preview failed product-owner review. Decision packet in `docs/research/farming-settlements.md`. |

## Approved boundary

The queue covers the 185 approved World History lessons. The completed references above remain complete even when they have no numbered production row. Position 2 also appears in the numbered table for historical tracking. Count each canonical ID once. Keep optional journey proposals in the [journey queue](journey-production-queue.md) until their lesson scope is approved separately.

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
