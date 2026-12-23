# What a learner can do in Chronos

Use this as the current behavior guide when a historical rollout plan or a design example differs. The [creation runbook](../content/lesson-creation-runbook.md) and [revision runbook](../content/lesson-voice-revision-runbook.md) own editorial decisions. No extra sign-off is introduced here.

## One journey, many ways in

| Moment | What the learner sees | What changes |
| --- | --- | --- |
| First visit | A human problem, a credited image and one primary start action | Looking at Home does not start a lesson. |
| Return | The next usable lesson, a sent-back note, a pending review or an honest end | Reopening starts at the top. Answers and completed sections remain. No automatic jump to an old scroll position. |
| Library and Search | Access label before the click. World History opens the existing drawer. | A locked deep link displays a credited object or scene and a route through published prerequisites. Only an accessible lesson can load progress. |
| Preview detour | Start the first available prerequisite. Continue toward the chosen subject after finishing it. | The goal travels in the URL. Each step is checked against current access. Leaving the detour for Home resumes ordinary recommendations. |
| The first tablets | Two objects from Uruk and Early Writing, one imagined dispute, a choice and a consequence | This is a read-only comparison. Back and reload preserve which object is open. Responses stay on the page. Ordinary lesson links retain normal access checks. No new journey, unlock or submission. |
| Opening guess where authored | A prediction before reading. The learner can see it again in context. | Ungraded. When linked, a parent can see the guess with review. Existing completions are respected. |
| Reading | Section position, optional inspection and accessible enlargement | Looking at a section can record exploration. Only the explicit finish action records completion. |
| Selection | Try, get specific guidance, try again | The best-supported choice satisfies the check. |
| Written check | Save an attempt and revise it. The strong-answer guide is for a parent. | A sincere attempt is required. A saved answer is separate from a submitted answer. |
| Finish | Guest progress stays in that browser. A linked learner sends work to a parent. A learner without a linked parent gets a link invitation. | A parent can return work or pass it. Pending review is distinct from a pass. Display actual card ownership. Do not infer an award from section progress or a preview. |
| Your cards | Home links to the Library shelf. Recall before turning a card over. Follow its lesson and sources. | Owned IDs are deduplicated. An example for an empty shelf confers no ownership. Reopening a card does not award it again. |

## A short release check

1. Use a clean browser profile with audit off. Search **Egypt** and open the Nile result. Compare its access label, preview, first action and drawer. A preview must not add a progress row. Follow a prerequisite and check the next offer. Also check an out-of-order completion, a returning learner, the end of the journey and an unreachable prerequisite.
2. Open the owner preview separately. On the smallest phone, before reading the interpretation, identify the thing a learner can actually see. Try the named control, the keyboard, the image description, slow or failed loading and enlargement. Check at 320px with 125% text, dark theme and reduced motion. Look at individual labels, credits, targets and focus rings as well as page width.
3. Try **The first tablets**, then the ordinary lesson URL. The same object has a different job in each. Verify the two study stops leave no saved answer, progress or award. Test both an empty shelf and one containing multiple earned cards.
4. With a disposable linked profile, test a draft, failed save and retry, parent return, correction, pass and card. Switch to a second profile on the same device and check separation. If live credentials are unavailable, distinguish automated gateway tests from a live family check.

Keep observations short. Record the screen, the action and its result. Separate browser measurements, editorial reads and actual learner behavior. Use [sampled learner observation](../content/lesson-production/learner-observation.md) for a few willing preteens and older teens. Ask what the burnt flint dates, what the chariot carving leaves out, and three to seven days later what a different royal image can establish. Record adult help and voluntary return separately. Remove a highlight if the learner remembers the ring and misses the clue.

## Where to change behavior

- [Access and continuation](../../src/domains/journeys/discoveryAccess.ts), [path tests](../../tests/discovery/access-path.test.ts), [discovery screens](../../src/app/ChronosApp.tsx)
- [Learn](../../src/learn/LearnApp.tsx), [progress and family review](../../src/learn/progress.ts), [Learn tests](../../tests/learn/LearnApp.test.tsx)
- [Image details](../../content/inspections.ts), [two-object comparison](../../src/learn/FirstTablets.tsx), [card shelf](../../src/app/CardShelf.tsx)

A future multi-journey release needs an explicitly authored context, persisted journey state, and tests for choosing the same lesson from two different journeys while credit stays global. Do not infer that feature from the short comparison. Start with one approved journey and test how learners get back before expanding the catalog.
