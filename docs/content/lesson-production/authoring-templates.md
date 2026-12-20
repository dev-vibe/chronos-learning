# Chronos lesson production authoring templates

Use one `docs/research/<lesson>.md` note. Copy only the current block: [research](#research-and-design-record), [design](#design-record), [prototype review](#prototype-review-record), [images if used](#image-record) and [sign-off](#final-sign-off). Replace placeholders with evidence. Omit unused optional blocks; explain consequential omissions. Keep exact headings and unindented version, blueprint and support fields for the gate scripts.

## Research and design record

```markdown
# <Lesson title> research and editorial note

## Owner decision card (Stage 3B)

Recommended focus:
Kid's question (provisional):
Tell a friend (one sentence):
Why this matters historically:
Approve the direction or flag a change by number. Use 3–5 short rows. Combine the retelling and significance if they repeat.

| # | Provisional teaching beat — one-sentence message | Visual that might help (or none) |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |

Decision-changing caveat, if any:
[Research packet](#recent-challenge-audit-stages-3a3b) · Decision status:

## Work boundary

Lesson ID:
Branch / draft PR:
Production order, dependency evidence and any owner constraint:
Optional issue reference:
Research-note identity/version:
Production record version: 2
Journey/chapter/position:
Required or optional:
Accountable reviewer:
Validation tier: reference | high-risk | ordinary

## Node proposal

Provisional until Stage 3B; refine this brief in place, preserving the decision card and dated response.
Essential question:
Durable understanding:
Supporting understandings:
Evidence encounter:
Prerequisites:
Common misconceptions:
Scope — dates/places/actors:
Why this is one lesson:
Non-goals/deferred material:
Bridge from previous lesson:
Bridge to next lesson:
Geographic orientation: recognizable wider-world anchor → region → lesson places:
Orientation sentence and map size (only if a map is proposed, at Stage 10):

First encounter or return (and why, based on the learner’s path):
Life here, if applicable: <what the reader should picture, whose experience it is and where the story shows it>

## Research questions

- <question>

## Source ledger

Access date (ISO), reviewer and exceptions:

| Source ID | Citation/link | Type/expertise | Role (central supporting / qualifying / discovery lead) | Claims supported and exact location | Limits/bias | Corroboration | Rights | Review |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## Recent-challenge audit (Stages 3A–3B)

Baseline account that would otherwise be inherited:
Default search window and any extension beyond approximately 50 years:

| Revision/upset and consequence | Origin/current form | Evidence/provenance | Method and inferential link | Independent corroboration | Strongest countercase | Discriminating test | Status | Lesson consequence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

Full matrix above is for consequential challenges, including the inherited account. Peripheral proposals are screened briefly:

| Proposal / evidence lead | Why peripheral or deferred | Reconsider if |
| --- | --- | --- |

Ancient, Indigenous, local, descendant, or transmitted accounts considered:
Comparative analyses considered:

### Coverage statement

<Actual search window, terms, channels and evidence trails; strongest contrary finding, inaccessible evidence and material gaps. Expand only where the story could change.>

### Research-direction packet and product-owner response

Provisional synthesis:
Possible effect on essential question and central argument:
Required main-lesson highlights:
Story Arc / Investigation depth candidates:
Judgments or further research requested from product owner:
Packet shared (date/link):
Product-owner response (date and reference):
Follow-up research and disposition:
```

## Design record

After direction approval, append the following. The node proposal is the shared brief. Do not copy it into the blueprint. Only for a lesson outside five to eight sections, add `Section-count exception:` followed on the same line by the specific teaching reason in the storyboard.

```markdown
## Claim ledger

| Claim ID and wording | Kind | Certainty | Sources | Counterevidence/limits | Missing perspective | Learner treatment | Review |
| --- | --- | --- | --- | --- | --- | --- | --- |

## Central claim support

List every claim carrying the explanation, chronology, attribution, key visual relationship or major misconception correction. Repeat rows for independent support or qualifying evidence; exact locators identify page/figure/passage/object and relevant context. Register central source IDs in authored content. The gate validates IDs/structure; reviewers judge completeness and claim fit.

| Claim ID | Source ID | Locator | Review |
| --- | --- | --- | --- |
| <registered claim ID> | <registered source ID> | <p. / fig. / named passage / object ID and description> | <reviewer, date, close-reviewed> |

## Content triage

| Candidate idea | Essential/supporting/enrichment/deferred/rejected | Why | Destination |
| --- | --- | --- | --- |

## Learning blueprint

Indispensable vocabulary:
Historical-thinking move:
Retrieve: <earlier idea and existing lesson ID, or everyday prior knowledge for an opening lesson>
Extend: <how the explanation develops or complicates that idea>
Revisit: <where it returns; mark planned/unpublished content honestly>
Reasoning progression: <prior scaffold → current move → next increase in independence>
Transfer plan: <reviewed unfamiliar evidence here or at a named later occasion; justify deferral>
Completion versus mastery: <sincere attempts record study; what observation could show independent understanding>
Required sincere-attempt evidence:
Story spine: <person, object, place or puzzle followed from opening to end>
Memorable moments: <two to four true, specific details or stories a learner would retell>

## Kid's question

Plain words first, then checked against the claim ledger (runbook Stage 6A). The draft checks go in the Prompt rationale table.

Kid's question: <the question a curious 12-year-old would ask, in their words>
Kid's answer: <two or three sentences they could tell a friend: what happened and why, with one or two real details>
Big question: <the one question this history raises that people still argue about, from a specific moment in the lesson, with no single right answer; or `none` and why>
How we know, in one line: <the one piece of detective work the lesson tells>

## Section/component storyboard

| Order | Section ID | Learner-facing heading | Point (one sentence a kid could repeat) | Authoring purpose (not shown) | Claims/sources | Module | Media/action | Transition |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

Point: each section's point is written before its prose and checked by the kid read; see [Point-first sections](authoring.md#point-first-sections). Purpose is written positively, never “then name its limits”.
Heading voice: each learner-facing heading names the subject or job in ordinary words. Fail metaphors, riddles, and punchlines. If the heading needs explaining, rewrite it.
Eyebrows and module titles: optional; say what this box holds in plain words; no stock labels reused from other lessons, and never a box of what the evidence can and cannot show.

## Terms

Optional. Rules: [creation runbook Stage 9, Lesson terms](authoring.md#lesson-terms). At most 8 featured; every definition cites claims and sources the lesson registers.

| Term ID | Label (aliases) | Kind | Definition (≤ 30 words, two sentences) | Gloss (featured only, ≤ 10 words) | Featured | Primary section | Claims/sources | Marked in sections |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

## Media decisions

| Intention ID | Section ID | Teaching question | Form | Evidence/claim basis | Depiction label | Accessible equivalent | Stage 14A treatment | Commitment / deferral | Final review |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
```

Continue with [card and prompts](#card-and-prompts). The image block is for final production only.

## Image record

````markdown
## Image lifecycle

Use one block below for every accepted image. Keep every actual subject reference and the final image visible in rendered Markdown so reviewers can compare them without locating files manually. Repeat the reference preview row for every input; style/layout references do not count as evidence for a real subject.

### `<media-id>` — <teaching role>

#### 1. Reasoning and source basis

- Teaching job:
- Governing claim IDs:
- Factual/historical sources:
- Why image instead of no media:
- Depiction and uncertainty boundary:

#### 2. Reference image or reviewed data actually used

For direct evidence and image-based transformations, show the actual reference image. For factual native/vector/data rendering, link the reviewed measurements or dataset and versioned renderer instead of inventing a reference image; retain a visible accepted-final preview and compare its labels, geometry, measurements, and relationships against that record. Maps still require the authoritative geographical anchor specified in the map guidance. The gate accepts both this heading and the earlier image-only heading.

| Reference preview | Origin and permitted use |
| --- | --- |
| ![Reference for <media-id>](<repository-relative-reference-path>) | Creator/institution:<br>Canonical origin:<br>License/use:<br>Accessed: |

- Repository research copy and SHA-256:
- Edit mode: style-only transformation | adapted composition | direct use
- Visual relationship to preserve:
- Locked layout/detail invariants (required for style-only transformation):
- Details not to copy or infer:

| Depicted real subject / composite panel | Actual subject reference and object/accession or figure ID | Input path and SHA-256 | Physical or measured details to preserve | Final fidelity verdict |
| --- | --- | --- | --- | --- |
| <each subject; no uncovered real subjects permitted> | <photograph, scan, measured drawing, or published plan of that subject> | <actual image supplied to tool or reviewed data used by renderer> | <identity, morphology, inscription, wall relationships, survey patterns as applicable> | pass / fail |

- Separate style/layout-only references:
- Unsupported subjects omitted or replaced with native text:

#### 3. Generation or transformation

- Operation: image edit | direct licensed use | crop/compression only | deterministic/native/vector rendering
- Reviewed data/code paths and versions (for deterministic output):
- Every actual input path and SHA-256:
- Tool/model/date:
- Complete prompt, including subject-to-reference mapping and prohibition on invented physical or measured details (`No generation` when applicable):

```text
<exact prompt, unchanged>
```

- Candidate/rejection record:

#### 4. Accepted final image

| Reference used | Accepted final |
| --- | --- |
| ![Reference comparison for <media-id>](<repository-relative-reference-path>) | ![Accepted final for <media-id>](<repository-relative-final-master-path>) |

- Final master path, dimensions, and SHA-256: (archival research copy; typically PNG)
- Runtime/fallback path and SHA-256: (catalog `sourcePath` under `public/images/` plus optimized fallback; JPEG + `photo` when the archival file cannot meet ql-v1)
- Reviewer/date/status:
- Subject coverage verdict — every depicted real subject has an actual visual reference or reviewed factual data used by the method: yes | no (a `no` cannot be accepted)
- Subject fidelity verdict — every subject preserves its referenced physical or measured details: yes | no (a `no` cannot be accepted in either edit mode; illustrative/reconstruction labels do not waive this)
- Fidelity verdict — every locked invariant retained: yes | no (a `no` cannot be accepted)
- Lesson-size verdict — evidence-bearing differences remain visually distinct on desktop and mobile: yes | no (a `no` cannot be accepted)
- Comparison verdict — preserved relationship:
- Comparison verdict — intentional changes:
- Comparison verdict — unsupported details checked:
````

## Card and prompts

```markdown
## Knowledge Card decision

Decision: card | no card
Rationale:
Stable card ID, category, class, and unlock lesson if applicable:
Understanding anchored:
Sources and visual brief:

## Prompt rationale

| Prompt ID | Draft question (6A), then link to authored wording (12) | Sentence it checks or big question | What the lesson must show first | Misconception a wrong choice exposes | Link to kid read (14C) |
| --- | --- | --- | --- | --- | --- |

Guess before reading (optional, runbook Stage 9; not a check, never graded):

| Guess ID | Question (one real question, no single right answer) | Sentence starter | Payoff module: the paragraph that answers it | Kid reader's restatement (14C) |
| --- | --- | --- | --- | --- |

## Ages 11–15 transformations

Initial drafting reference: roughly 12–13; age fit remains a hypothesis until observed with learners.

- <original complexity or risk> → <learner treatment without distortion>
```

## Individual media decision

Use this block for any medium requiring more detail. Follow the specialist runbook rather than copying its procedure here.

```markdown
Teaching purpose:
Claim/source basis:
Selected form and alternatives considered:
Depiction mode/label:
Placement and learner action:
Accessibility equivalent:
Rights/provenance:
Specialist runbook outputs:
Review status:
```

## Prototype review record

```markdown
## Learner-prototype review

Prototype lesson ID:
Research-note identity/version:
Preview route:
Prototype commit:
Validation tier: reference | high-risk | ordinary
Deterministic prototype gate: pass | fail

### Media intentions

| Intention ID | Section ID | Annotation shown | Review state | Disposition |
| --- | --- | --- | --- | --- |

### Targeted passes (Stage 14D)

Editorial reader and version reviewed:
Specialist escalation if triggered (reason, reader and result):

| Pass | Reader | Flags | Fixes made or reason kept |
| --- | --- | --- | --- |
| Names | | | |
| Points and details | | | |
| Plain words | | | |
| Questions | | | |

### Kid read (Stage 14C)

Reader: <fresh agent/session/model and what it saw before retelling>
Unaided retelling and first point of confusion: <capture before showing checks, or explain a prompt-only retest>
Feedback reader and result (if applicable):
`lesson:check-questions`: <no flags | flags kept, with reasons>

| Round | Restatements match intent, with “yes”? | Answers on target? | Section points match? | Retelling matches kid's answer? | Flags | Fixes made |
| --- | --- | --- | --- | --- | --- | --- |

First round's question restatements (word for word):
Reader’s picture of life here (detail, source in the lesson, any guess and resulting edit):

### Author quality check (Stage 14B)

Checked by/date:

| Question area | Pass/revise/blocking/N/A | Evidence from prototype | Disposition |
| --- | --- | --- | --- |
| Mental model | | | |
| Section points | | | |
| Cumulative learning | | | |
| Momentum | | | |
| Cognitive load | | | |
| Headings | | | |
| Prompt fit | | | |
| Evidence reasoning | | | |
| Proportionality | | | |
| First encounter | | | |
| Visual value | | | |
| Meaning | | | |
| Story | | | |
| Next action | | | |
| Research integrity | | | |
| Rights, media and accessibility | | | |
| Technical integrity | | | |

### Product/editorial review

Reviewer/date:
State: pending | changes requested | approved
Material decisions:
Blocking findings:
Explicit safe deferrals:
```

## Final sign-off

```markdown
## Final sign-off

Research checkpoint response (owner touchpoint 1): <date / link>
Prototype approval (owner touchpoint 2): <date / link>
Implementation and release gates: pass <date>
Publication: <PR link>; <n> media objects checksum-verified or no media; PR merge records publication
Owner hosted check (owner touchpoint 3): pass <date>
```
