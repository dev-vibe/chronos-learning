# Understanding prompts

Part of the [lesson creation runbook](../lesson-creation-runbook.md#operational-path). Use only for the current phase.

## Stage 12 — Author understanding prompts and feedback

Read one question across its entire path. Match the people, objects, places, quantities and dates in the question with the rendered figure, choices, hint, explanation, parent guidance and card. If a conclusion needs another source, make that clear before the learner answers. A minimum date cannot establish the order of two finds by itself. In the same pass, try a wrong answer and follow the retry back to a detail the learner can actually see.

The checks were drafted at Stage 6A from the kid's answer. This stage makes them clear, fair and kind. Question writing is its own job: do it as a separate pass once the lesson text exists, in the same order as Stage 6A (plain words first, then check the facts against the claim ledger, then the banned words), run `npm run lesson:check-questions -- --lesson <lesson-id>` until it has no flags you cannot justify, and test the result with the Stage 14C kid read.

A learner who does not understand a question learns nothing from it, and neither does the parent reading the answer. Every rule below serves one test: **a 12-year-old reads the question once and knows exactly what to do and what kind of answer is wanted.**

### What the checks are for

Normally use two required prompts:

1. one multiple-choice question (or ordering, matching or image question) about the most important idea in the kid's answer;
2. one written question asking for a judgment grounded in the lesson. When no honest choice arises, use a new case instead. Keep the same historical idea, change one circumstance and supply any unfamiliar facts. A learner should be able to explain the answer with one detail they just learned. If the case is invented, make that clear. For example, after a lesson on how Akkad governed distant cities, “Imagine the king’s army has left a city. Which job would you give the official who stays behind, and why?”

Ask about the history: what people did, why they did it, how it worked, what changed, what it was like. The big question is about the history too: it asks what to make of something that happened, and it can only be answered well with what the lesson taught. Ask how we know only when the detective work is itself one of the lesson's main moments, and then ask it concretely (“How could archaeologists tell that the people of Ganj Dareh were keeping goats?”). Do not use the checks to quiz what the evidence cannot prove. The lesson tells the learner what is still unknown; the checks do not test it.

**One question per prompt.** Every prompt asks exactly one question, and each written prompt gets one answer box for one answer. No numbered parts such as (1) and (2), no “and also…”, no second question mark, no “Choose one X, then…”. Learners at this age reliably miss the second part of a combined question. If the check needs two things, make two prompts the learner answers one after the other. Stay within three required prompts: if splitting would need more, drop the least important ask.

**Make them use the idea, not copy it.** The lesson states the main idea plainly; the written question must not be answerable by copying or lightly rewording a sentence from the lesson. Ask the learner to compare the cases, choose and give a reason, apply the idea to the other case, or predict. Search the lesson for a sentence that answers the written question; if there is one, rewrite the question. Guided thinking of this kind beats both telling alone and leaving learners to work it out alone ([Alfieri et al., 2011](https://doi.org/10.1037/a0021017)).

### Write the question the way a person would ask it

- **Ask a real question, not an exam task.** A real question is one a curious person might ask out loud: “Why did Akkad build so many ovens at Leilan?”, “What were the people of Ganj Dareh doing with their goats?” An exam task asks the learner to judge statements: “Which conclusion is best supported?”, “Which statement does this evidence support best?”, “What is the strongest conclusion?”. Do not use those stems. Ask the question the right answer answers.
- **Name the thing; never use a category label.** Say “Merer's diary”, “the hoofprints in the mud bricks”, “the princess's seal on the palace door”. Never say “a clue”, “a find”, “the evidence”, “a source”, “an example”, “one of the sites” or “this pattern” in a check, even if the lesson uses the word somewhere. A label is the writer's way of seeing the lesson; the learner has to rebuild the writer's whole framing before they can start.
- **Say what you are trying to figure out.** A question about a thing says what the thing tells us about: not “What does the seal show?” but “What does the princess's seal tell us about how Akkad got along with the king of Urkesh?”. A learner should never have to guess “a clue to what?”.
- **Use only the lesson's words.** Every word in the question appears in the lesson with the same meaning, or is an everyday word a 12-year-old uses. If the lesson said “the king's people ran the city”, do not ask about “administration” or “control”. Explaining a hard word in the lesson does not make it fine in a question. Hard wording tests reading, not history. These words are banned everywhere a learner reads a check: the background sentences, the question, the options, the hint and the feedback. The table lists common offenders, not every one: any word a 12-year-old would not use at home is out.

  | Instead of | Write |
  | --- | --- |
  | conclusion; which statement; best fits; strongest; most likely; which of the following | ask the question the right answer answers |
  | evidence; a find; a clue; a source; this pattern; an example | the thing's name: Merer's diary, the ovens, the door seals |
  | arrangement; connection; tie; relationship; role | the actual link: who was in charge, a marriage, a trade, a boss |
  | suggest; indicate; demonstrate; establish; imply; attest | show, tell us (or ask “why do you think…”) |
  | significance | why it matters |
  | control; kept hold of; administration; governed | ran the city; stayed in charge; told people what to do |
  | analyze; infer; consider; evaluate | cut it and ask the question |
  | researchers are still trying to answer; cannot prove; does not tell us | nothing: say what is unknown in the lesson, not in the check |
  | any “not” or “except” in the question | the positive question |
- **Ask about the thing you care about, not what the find “shows”.** “What does the seal show about Akkad's rule?” is the old exam question in plain clothes. Put the find in a background sentence and ask the history directly: “An Akkadian princess's seal was found on a door in the palace at Urkesh. Why do you think she was living there?”
- **Ask it positively.** Never pose the ask as a negative: “Name one thing this does not tell us”, “What can this not prove?”, “Why would a victory alone not tell us…?”. Ask the positive question: “After the soldiers went home, what did people still have to do every day to keep the city running?”.
- **Short, friendly and direct.** Address the learner as “you”. Put any background in a short sentence before the question, then ask the question in one sentence of about 20 words or fewer. Keep background and question together to about 40 words.
- **Show the answer's shape.** A written question says how much to write (“Write one or two sentences”) and where the answer comes from: from the lesson (“Use something from the story”) or from their own thinking (“There is no single right answer. Make your best guess and say why.”). Kids answer better when they know which kind of question it is. The hint gives a sentence starter (“I think… because in the story…”). Giving a reason is part of answering one question, not a second task; a second question is a second task.
- **Put what they need in front of them.** For a multiple-choice question, the stem names the specific things to reason from (what was found, where, how many) so the learner reasons from them rather than trying to remember the lesson's title.
- **Go deep in plain words.** The big historical-thinking ideas are kid questions underneath: Why did it happen? What happened because of it? What changed, and what stayed the same? What was it like for them? How do we know? Why does it matter? Use the concepts to plan; write only the kid questions. Deeper questions work when they are concrete and tied to the lesson's people: “Which would you rather have been: a farmer at Çatalhöyük or a hunter who moved with the seasons? Give one reason from the story.”, “Sargon had his wins carved in stone. Why do you think kings had their wins carved where people could see them?”, “The people of Ganj Dareh let the female goats live and ate the young males. Why was that a smart choice?”. Each asks one question, and a parent can judge the answer against the lesson.

### Write the multiple-choice options

- Each option is a short, plain answer to the question, in the learner's words: “They sent their own officials to run it.” Not a hedged claim: “Both places had Akkadian connections, but the evidence points to different or uncertain arrangements.”
- Put the whole question in the stem, so a learner knows what is asked before reading the options. Three options are enough; use four only when a fourth real misunderstanding exists. No “all of the above” or “none of the above”.
- Each wrong option is a mistake a real kid could make after reading the lesson quickly, or a popular myth the lesson corrects (“Slaves captured in war built the pyramids”), written as confidently and at about the same length as the right one: a plain sentence of roughly 6–14 words, with no “but…” clause. No joke options.
- No tells: the right answer is not the longest, the only hedged one, or the only one without “every”, “always”, “never” or “all”. Do not hedge the right answer when the lesson states it plainly. When it is uncertain, put the hedge in the question (“What do the archaeologists think…?”). When “nobody knows yet” is itself the right idea, make it a plain option of its own rather than hedging every option.
- Keep the right answer to one idea. Do not join two claims with “and” unless both are the point.
- Every option has `feedback` and the prompt has a `hint`. Name the right option in `bestOptionId`.

### Hints, feedback and explanations

These are read by the same 12-year-old and follow the same plain-words rules.

- **Hint:** the first step, said simply and pointing at a named place in the lesson: “Look back at the ovens at Leilan. What had to happen every single day?”. A written prompt's hint may give a sentence starter: “Start with ‘The people at Leilan had to…’”. Never the answer; never a reasoning instruction such as “Ask what each find shows at its own place before you compare”.
- **Wrong-option feedback:** one or two sentences that send the learner back to a named section with one plain question to look for. It does not reveal the answer. “Look back at the part about the ovens at Leilan. Who was in charge of the farm work there?”.
- **Right-option feedback:** one sentence saying why it is right, in the lesson's words.
- **Explanation:** for a multiple-choice prompt, the learner reads it after the right pick: one or two plain sentences on why that answer is right, using the lesson's details. For a written prompt, only the parent sees it, on Review, as “What a strong answer covers”: write it for a parent who did not read the lesson closely, naming the plain answer and the one or two details from the lesson a good answer would use. Mention what is unknown only if a good answer genuinely depends on it.

### Other prompt rules

- A written prompt requires a sincere attempt, not perfection. A multiple-choice prompt is done once the learner picks the best option, so its hint and feedback must help them get there.
- Use stable prompt and option IDs. Once published, a prompt ID stands for its question, and changing it is a [prompt revision](../prompt-revision-runbook.md).
- Avoid dependence on an unimportant date, name or vocabulary trick. The learner should succeed by understanding the lesson, not by remembering trivia or knowing things from outside it.
- Keep failure calm, specific and recoverable. Never use lives, timers, streak threats, score spectacle or punitive repetition.
- Do not pretend a minimum character count grades historical sophistication.
- Exclude learner free text from general analytics.

### Guess questions

A guess before reading (Stage 9) follows the same wording rules as a check, and `npm run lesson:check-questions` checks it with them: one question, asked positively, in the lesson's own words, with no exam stems or category labels.

- **One real question with no single right answer.** Kids should be able to answer from everyday sense before reading: “After the army went home, what would a king need so that the people there kept doing what he said?”, not “What did Sargon do at Leilan?”.
- **About the lesson's main question.** It is the kid's question (Stage 6A) asked out loud, and the ending answers it. Do not guess at a side detail.
- **Never graded.** No hint, options, feedback or explanation, and no word in the question that sounds like a test (“correct”, “best”). It is not one of the lesson's checks; the multiple-choice check still asks the opening question or a step toward it.

### Check each prompt before the kid read

Run `npm run lesson:check-questions -- --lesson <lesson-id>` first. It catches the common mechanical problems (banned words, negatives, numbered parts, extra question marks, long questions and options, missing hints or feedback). Fix every flag, or record in the research note why one stays. Then answer these yourself, and let the Stage 14C kid read confirm them:

- Say out loud, in one sentence, what the question asks the learner to do. Would a 12-year-old say the same thing after one read? If you need two sentences, rewrite it.
- Circle every word that is not in the lesson or in everyday speech. Replace each one.
- Circle every category label (clue, find, evidence, example, source, pattern). Replace each one with the thing's name.
- Does the question say what the learner is trying to figure out? Could they ask back “a clue to what?” or “show what about what?”.
- Count the question marks and the tasks. One of each.
- For a written prompt, search the lesson for a sentence that already answers it. If you find one, the question tests copying; rewrite it.
- For a written prompt, write a two-sentence answer a 12-year-old would write, using only the lesson's words. If you cannot, the lesson does not teach it, or the question asks it too abstractly.
- For a multiple-choice prompt, cover the question: could someone who skipped the lesson pick the right answer from the options alone (the longest, the only hedged one, the only one without an absolute word)? If so, rewrite the options.
- Read each wrong option's feedback on its own. Does it give the answer away? Does it tell the learner where to look and what to look for?
- Would a wrong answer reveal a real misunderstanding, and does its feedback fix it?

| Instead of | Ask |
| --- | --- |
| Which conclusion best fits the whole pattern of evidence at Giza? | Merer's diary tells how his boat crew hauled limestone for Khufu's pyramid. Near the Giza pyramids, archaeologists dug up a town where workers lived and baked bread. Who built the pyramids at Giza? (Options: Teams of Egyptian workers, fed and housed by the king / Slaves captured in faraway wars / Nobody knows who built them) |
| At Leilan… At Urkesh… What is the strongest conclusion? | At Tell Leilan, Akkad built a big walled building full of ovens, grain and clay tablets. What was it for? (Options: Feeding the workers and keeping track of grain for Akkad / A temple for Akkad's gods / A palace for the king of Akkad) |
| Choose Tell Leilan or Urkesh. (1) Name one thing archaeologists found there. (2) Say what it shows about how Akkad kept hold of the city after the fighting. | Sargon's army could win a city in battle. Why was running a city like Leilan afterward so much more work? Write one or two sentences. |
| (1) Choose one clue from the Osirion, Hawara or the stone vessels, and say what it might mean. (2) What would you look for next to check your idea? | Workers at Giza lived in a town near the pyramids, with its own bakeries. Why do you think the kings fed and housed so many workers? Write one or two sentences. |
| Choose one region… (1) Name one crop… (2) What is one question… researchers are still trying to answer? | The first farmers in Southwest Asia grew wheat. The first farmers in New Guinea grew bananas and taro. Why does that mean the New Guinea farmers worked out farming for themselves? |
| Hint: Think about what people would have to keep doing after the soldiers left, or what tie a find shows between the city and Akkad. | Hint: Look back at the ovens at Leilan. What had to happen every single day? |

### Why these rules

For editors, not for drafting. Rewording test items into everyday words, with the content unchanged, raises scores for all students ([Abedi and Lord, CRESST](https://cresst.org/?p=2850)). Saying where an answer comes from helps learners answer ([Question–Answer Relationships](https://www.readingrockets.org/classroom/classroom-strategies/question-answer-relationship-qar)); a sentence starter is the kid-sized version of claim and support ([Project Zero, Claim–Support–Question](https://pz.harvard.edu/resources/claim-support-question)). The historical-thinking concepts behind the deep questions are [Seixas's](https://www.thecanadianencyclopedia.ca/en/article/historical-thinking-concepts), phrased for younger learners in the [Digital Inquiry Group's grades 3–5 chart](https://www.inquirygroup.org/history-lessons/historical-thinking-chart). Option rules follow [Haladyna, Downing and Rodriguez's item-writing review](https://cpl.health.unm.edu/AssetListing/Writing-Questions-for-Learning-and-Assessment-2573/Rules-for-Multiple-Choice-Items-Haladyna-et-al-2002-5943). A question asked before reading helps memory for that question only, more so when learners guess first ([St. Hilaire, Chan and Ahn, 2024](https://par.nsf.gov/servlets/purl/10511812)), and stories built around a problem the reader wants solved are understood and remembered better than explanation (Daniel Willingham, “The privileged status of story”, *American Educator*, Summer 2004).
