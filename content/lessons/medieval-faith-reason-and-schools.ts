import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh78Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.medieval.faith-reason-and-schools",
      "status": "draft",
      "legacyAliases": [],
      "title": "Faith, Reason, and the Medieval Schools",
      "masthead": "c. 1088–1300 CE",
      "place": "Muslim Spain, Egypt and the schools of Paris",
      "chronology": {
        "startYear": 1088,
        "endYear": 1300,
        "display": "c. 1088–1300 CE",
        "approximate": true
      },
      "significance": "Is believing something the same as being able to prove it?",
      "learningOutcome": "Arguments about whether time had a beginning moved across Greek, Arabic, Hebrew and Latin scholarship. Jewish and Christian thinkers could share a limit on proof while drawing on different religious traditions.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh78.story1",
          "heading": "An argument in Paris",
          "purpose": "Ask how Paris students could study Aristotle when the bishop condemned one of his views.",
          "modules": [
            {
              "id": "module.wh78.story1",
              "type": "prose",
              "body": "Imagine your school requires you to study a philosopher. Then the bishop warns that one of the philosopher’s most famous ideas goes against your faith. What do you do when you reach that page?\n\nAt the University of Paris, the ancient Greek thinker Aristotle was required reading for arts students. In 1270 the bishop, Étienne Tempier, condemned Aristotle’s view that the world had always existed. A Christian teacher in Paris, Thomas Aquinas, took up a tricky question. Could anyone prove Aristotle wrong?",
              "claimIds": [
                "claim.wh78.story1"
              ],
              "sourceIds": [
                "source.wh78.ref1",
                "source.wh78.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh78.story2",
          "heading": "A world without a beginning",
          "purpose": "Show how Ibn Rushd could defend an endless past while giving God a role in it.",
          "modules": [
            {
              "id": "module.wh78.story2",
              "type": "prose",
              "body": "Pick any moment in history. Can you imagine the moment just before it? Keep going back. If every moment has an earlier one, where could a first moment fit?\n\nIn the 1100s, Ibn Rushd, a Muslim judge and philosopher from Córdoba in Muslim Spain, defended this idea of an [[eternal]] world. He still saw a role for God. For Ibn Rushd, God was the ultimate reason anything moved at all, even if motion had always been going on.",
              "claimIds": [
                "claim.wh78.story2"
              ],
              "sourceIds": [
                "source.wh78.ref1",
                "source.wh78.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh78.story3",
          "heading": "Maimonides weighs the arguments",
          "purpose": "Trace how a close reading of a rival argument helped Maimonides spot an assumption.",
          "modules": [
            {
              "id": "module.wh78.story3",
              "type": "prose",
              "body": "Around 1190 in Egypt, a Jewish scholar named Maimonides wrote a book in Arabic for a student wrestling with questions like these. In his Guide of the Perplexed, he examined an argument from Aristotle’s followers.\n\nAn oak grows from an acorn. A chick hatches from an egg. Everything we see forming comes from something already there. So how could a whole world come from nothing?\n\nMaimonides spotted a hidden assumption. Why should the birth of the world follow the rules we see inside it? He concluded that Aristotle’s case left room for the biblical account of creation.",
              "claimIds": [
                "claim.wh78.story3"
              ],
              "sourceIds": [
                "source.wh78.ref2",
                "source.wh78.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh78.story4",
          "heading": "A cause and a beginning",
          "purpose": "Connect two translation routes to the question of what a cause can explain.",
          "modules": [
            {
              "id": "module.wh78.story4",
              "type": "prose",
              "body": "Two translators turned the Guide into Hebrew. Around 1240, an unnamed translator used Judah Alharizi’s Hebrew version to make a Latin one. By then, university scholars could also read Latin translations of Ibn Rushd’s Arabic explanations of Aristotle.\n\nAquinas studied Ibn Rushd’s argument about earlier moments. He separated two questions. What keeps the world in existence? And how far back does time go?\n\nHis answer to the first was God. But God could have kept the world in existence forever. Knowing what the world depended on still left its age a mystery.",
              "claimIds": [
                "claim.wh78.story4"
              ],
              "sourceIds": [
                "source.wh78.ref1",
                "source.wh78.ref3",
                "source.wh78.ref4",
                "source.wh78.ref6"
              ]
            },
            {
              "id": "module.wh78.evidence",
              "type": "knowledge",
              "eyebrow": "The footprint that was always there",
              "title": "The footprint that was always there",
              "body": "Sort three claims as Aquinas would. Which could reason establish? Which did he take on faith? Which did he reject? Use these clues from his essay.",
              "items": [
                {
                  "label": "A. Time had a beginning",
                  "detail": "Aquinas opens by accepting the Church’s teaching that the world began. Then he asks whether God could have made a world that had always existed."
                },
                {
                  "label": "B. Reason can prove time began",
                  "detail": "Aquinas borrows a puzzle from Augustine. Imagine a foot that has always pressed into dust. Its print has always been there too. Can you point to a first step?"
                },
                {
                  "label": "C. The world depends on a creator",
                  "detail": "Even in that strange case, the foot explains the print. Which one causes the other? Aquinas thinks philosophers can also show what gives the world its existence."
                }
              ],
              "sourceIds": [
                "source.wh78.ref3",
                "source.wh78.ref4"
              ],
              "claimIds": [
                "claim.wh78.clue1",
                "claim.wh78.clue2",
                "claim.wh78.clue3",
                "claim.wh78.finding"
              ]
            },
            {
              "id": "module.wh78.finding",
              "type": "prose",
              "body": "C goes under reason. The pressure of the foot explains the print, and Aquinas thought reason could trace the world’s existence to God. He took A on faith and rejected B. A print with no first step would still have a cause.",
              "sourceIds": [
                "source.wh78.ref3",
                "source.wh78.ref4"
              ],
              "claimIds": [
                "claim.wh78.clue1",
                "claim.wh78.clue2",
                "claim.wh78.clue3",
                "claim.wh78.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh78.story5",
          "heading": "What a bishop could settle",
          "purpose": "Return to the risks of discussing Aristotle and the difference between a ruling and a proof.",
          "modules": [
            {
              "id": "module.wh78.story5",
              "type": "prose",
              "body": "Aquinas accepted on faith that time began. Like Maimonides, he thought neither side could prove its case by reason alone. He thought a weak attempt to prove it could actually damage people’s trust in his religion.\n\nIn 1277 Tempier banned the teaching of 219 claims in Paris. Even students who listened risked being cut off from the Church unless they reported themselves within seven days.\n\nSo what could a student do with that page of Aristotle? The ruling told you what you risked by defending his idea. To spot a gap in his argument, you still had to read the page.",
              "claimIds": [
                "claim.wh78.story5"
              ],
              "sourceIds": [
                "source.wh78.ref1",
                "source.wh78.ref3",
                "source.wh78.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh78.think",
          "heading": "Your turn",
          "purpose": "He studied Aristotle’s reasons closely enough to challenge them. Studying the argument helped him work out where he disagreed.",
          "modules": [
            {
              "id": "module.wh78.think1",
              "type": "prompt",
              "promptId": "prompt.wh78.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh78.think2",
              "type": "prompt",
              "promptId": "prompt.wh78.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh78.word1",
          "label": "eternal",
          "kind": "word",
          "primarySectionId": "section.wh78.story2",
          "definition": "Here, having no beginning or end in time.",
          "gloss": "lasting forever",
          "featured": true,
          "claimIds": [
            "claim.wh78.story2"
          ],
          "sourceIds": [
            "source.wh78.ref1",
            "source.wh78.ref7"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh78.story1",
        "section.wh78.story2",
        "section.wh78.story3",
        "section.wh78.story4",
        "section.wh78.story5",
        "section.wh78.think"
      ],
      "claimIds": [
        "claim.wh78.story1",
        "claim.wh78.story2",
        "claim.wh78.story3",
        "claim.wh78.story4",
        "claim.wh78.story5",
        "claim.wh78.clue1",
        "claim.wh78.clue2",
        "claim.wh78.clue3",
        "claim.wh78.finding"
      ],
      "sourceIds": [
        "source.wh78.ref1",
        "source.wh78.ref3",
        "source.wh78.ref7",
        "source.wh78.ref2",
        "source.wh78.ref6",
        "source.wh78.ref4",
        "source.wh78.ref5"
      ],
      "mediaIds": [
        "media.wh78.hero"
      ],
      "promptIds": [
        "prompt.wh78.read",
        "prompt.wh78.apply"
      ],
      "heroMediaId": "media.wh78.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined Paris lesson in 1270 as a clerk brings news of the bishop’s ruling."
    }
  ],
  "claims": [
    {
      "id": "claim.wh78.story1",
      "statement": "In 1270 the bishop of Paris condemned the view that the world had always existed.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref1",
        "source.wh78.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh78.story2",
      "statement": "Ibn Rushd defended an eternal world whose motion ultimately depended on God.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref1",
        "source.wh78.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh78.story3",
      "statement": "In the Guide of the Perplexed, Maimonides questioned whether ordinary changes could tell us how the world originated.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref2",
        "source.wh78.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh78.story4",
      "statement": "Aquinas held that God could have created a world with no first instant.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref1",
        "source.wh78.ref3",
        "source.wh78.ref4",
        "source.wh78.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh78.story5",
      "statement": "Tempier’s 1277 ruling threatened even listeners to prohibited teaching with excommunication.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref1",
        "source.wh78.ref3",
        "source.wh78.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh78.clue1",
      "statement": "A. Time had a beginning — Aquinas opens by accepting the Church’s teaching that the world began. Then he asks whether God could have made a world that had always existed.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref3",
        "source.wh78.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh78.clue2",
      "statement": "B. Reason can prove time began — Aquinas borrows a puzzle from Augustine. Imagine a foot that has always pressed into dust. Its print has always been there too. Can you point to a first step?",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref3",
        "source.wh78.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh78.clue3",
      "statement": "C. The world depends on a creator — Even in that strange case, the foot explains the print. Which one causes the other? Aquinas thinks philosophers can also show what gives the world its existence.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref3",
        "source.wh78.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh78.finding",
      "statement": "C goes under reason. The pressure of the foot explains the print, and Aquinas thought reason could trace the world’s existence to God. He took A on faith and rejected B. A print with no first step would still have a cause.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref3",
        "source.wh78.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh78.ref1",
      "title": "Influence of Arabic and Islamic Philosophy on the Latin West",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/archives/spr2022/entries/arabic-islamic-influence/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Stanford Encyclopedia of Philosophy, §§1 and 4.1. Latin Averroes translations, the 1255 Paris curriculum, God as prime mover, both condemnations and Aquinas’s discussion of earlier moments in Commentary on the Sentences II, d.1 q.1 a.5.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh78.ref2",
      "title": "Maimonides",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/entries/maimonides/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Stanford Encyclopedia of Philosophy, §§1 and 5. Fustat in Egypt, the Guide around 1190, the egg and acorn examples and the distinction in Guide II.17 between change and origin. II.25 and disputed readings of the author’s position.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh78.ref3",
      "title": "Thomas Aquinas",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/entries/aquinas/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Stanford Encyclopedia of Philosophy, §§1 and 3. Paris teaching in 1268–72, creation as ongoing dependence, the first moment of time, limits of proof and dangers of defending faith with weak arguments.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh78.ref4",
      "title": "Thomas Aquinas, On the Eternity of the World",
      "publisher": "Thomas Aquinas, On the Eternity of the World",
      "url": "https://sourcebooks.fordham.edu/basis/aquinas-eternity.asp",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Fordham Medieval Sourcebook, Robert T. Miller translation. Opening paragraphs distinguish belief in a beginning from a question about possibility. The passage citing Augustine, City of God X.31, reports the Platonists’ example of the footprint."
    },
    {
      "id": "source.wh78.ref5",
      "title": "Condemnation of 1277",
      "publisher": "Condemnation of 1277",
      "url": "https://plato.stanford.edu/entries/condemnation/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Stanford Encyclopedia of Philosophy, opening and account of the March 7 decree citing CUP 1:543. The 219 propositions, penalties for teaching and listening, seven-day reporting period and uncertainty about who held which positions."
    },
    {
      "id": "source.wh78.ref6",
      "title": "Moses Maimonides, The Guide to the Perplexed and A Guide to The Guide to the Perplexed",
      "publisher": "Moses Maimonides, The Guide to the Perplexed and A Guide to The Guide to the Perplexed",
      "url": "https://ndpr.nd.edu/reviews/moses-maimonides-the-guide-to-the-perplexed-translated-and-with-commentary-and-a-guide-to-the-guide-to-the-perplexed-a-readers-companion-to-maimonides-masterwork/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Notre Dame Philosophical Reviews, opening four paragraphs. Arabic work addressed to a student, Hebrew versions by Samuel ibn Tibbon and Judah Alharizi, and the anonymous Latin rendering from Alharizi’s version around 1240."
    },
    {
      "id": "source.wh78.ref7",
      "title": "Ibn Rushd [Averroes]",
      "publisher": "Ibn Rushd [Averroes]",
      "url": "https://plato.stanford.edu/entries/ibn-rushd/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Stanford Encyclopedia of Philosophy, introduction and life. The Andalusian judge and philosopher was born in Córdoba in 1126 and died in 1198."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh78.read",
      "lessonId": "lesson.medieval.faith-reason-and-schools",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Aquinas separate the need for a creator from the question of a first day?",
      "hint": "Look again at “A cause and a beginning”.",
      "explanation": "Dependence on God could last for any length of time, so it wouldn’t give a starting date.",
      "options": [
        {
          "label": "Knowing who caused something leaves open how long it has existed.",
          "feedback": "Dependence on God could last for any length of time, so it wouldn’t give a starting date.",
          "id": "option.wh78.choice1"
        },
        {
          "label": "He thought the Greek teacher knew the date of creation.",
          "feedback": "Look again at “A cause and a beginning”. Look at the two different things Aquinas wanted to know.",
          "id": "option.wh78.choice2"
        },
        {
          "label": "He thought a bishop could work out the age of the world.",
          "feedback": "Look again at “A cause and a beginning”. Look at the two different things Aquinas wanted to know.",
          "id": "option.wh78.choice3"
        }
      ],
      "bestOptionId": "option.wh78.choice1"
    },
    {
      "id": "prompt.wh78.apply",
      "lessonId": "lesson.medieval.faith-reason-and-schools",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A friend says you have to agree with a thinker to learn from them. How might Maimonides answer?",
      "hint": "Look again at “Maimonides weighs the arguments”. Think about the care he took with rival arguments.",
      "explanation": "He studied Aristotle’s reasons closely enough to challenge them. Studying the argument helped him work out where he disagreed."
    }
  ],
  "cards": [
    {
      "id": "card.wh78.story",
      "title": "Aristotle on the reading list",
      "category": "event",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1088,
        "endYear": 1300,
        "display": "c. 1088–1300 CE",
        "approximate": true
      },
      "place": "Muslim Spain, Egypt and the schools of Paris",
      "significance": "University rules made Aristotle central to study, and a bishop set limits on what teachers could defend.",
      "revealTitle": "Aristotle on the reading list",
      "revealBody": "Paris arts students had to grapple with Aristotle’s arguments. Translations gave them another voice to weigh, the Muslim judge Ibn Rushd, known in Latin as Averroes. The bishop’s ruling made it risky to endorse their view of an endless past.",
      "depictionLabel": "Reconstruction · Aristotle on the reading list",
      "facts": [
        "In 1255 the Paris arts faculty required students to read all the works of Aristotle known there.",
        "Latin readers used Ibn Rushd’s commentaries to make sense of Aristotle.",
        "In 1270 Tempier condemned the idea that the world had always existed.",
        "His 1277 ruling gave listeners seven days to report themselves."
      ],
      "lessonIds": [
        "lesson.medieval.faith-reason-and-schools"
      ],
      "sourceIds": [
        "source.wh78.ref1",
        "source.wh78.ref3",
        "source.wh78.ref7",
        "source.wh78.ref2",
        "source.wh78.ref6",
        "source.wh78.ref4",
        "source.wh78.ref5"
      ],
      "mediaId": "media.wh78.hero",
      "unlockLessonId": "lesson.medieval.faith-reason-and-schools",
      "recallPrompt": "How could a book be required reading in Paris while one of its ideas was forbidden?"
    }
  ],
  "media": [
    {
      "id": "media.wh78.hero",
      "locator": mediaLocator('media.wh78.hero'),
      "alt": "A clerk in a blue cloak holds out a folded letter with a red seal. Students lean in as their teacher looks up from an open book.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Aristotle on the reading list",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh78.ref1",
        "source.wh78.ref3"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/medieval-faith-reason-and-schools.md#image-lifecycle"
    }
  ]
};
