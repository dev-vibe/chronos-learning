import type { AuthoredContentModule } from '../assemble';

export const wh97Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.science.observation-and-cosmos",
      "status": "draft",
      "legacyAliases": [],
      "title": "A New Cosmos from Observation and Calculation",
      "masthead": "c. 1500–1650 CE",
      "place": "Italy, Persia and the Maya world",
      "chronology": {
        "startYear": 1500,
        "endYear": 1650,
        "display": "c. 1500–1650 CE",
        "approximate": true
      },
      "significance": "Could a changing shape in the sky prove that Earth moves?",
      "learningOutcome": "Telescopes let observers rule out a familiar model of the heavens even while two rival explanations still fit what they saw.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh97.story1",
          "heading": "Two views of Venus",
          "purpose": "Point a telescope at Venus on different nights over several months and a strange thing happens.",
          "modules": [
            {
              "id": "module.wh97.story1",
              "type": "prose",
              "body": "Point a telescope at Venus on different nights over several months and a strange thing happens. Sometimes it looks almost round and surprisingly small. At other times it looks like a thin [[crescent]], yet the distance from tip to tip is much bigger. In 1610 Galileo saw these changes through a telescope in Italy.",
              "claimIds": [
                "claim.wh97.story1"
              ],
              "sourceIds": [
                "source.wh97.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh97.story2",
          "heading": "Where the sunlight falls",
          "purpose": "The Sun lights half of Venus at a time.",
          "modules": [
            {
              "id": "module.wh97.story2",
              "type": "prose",
              "body": "The Sun lights half of Venus at a time. When Venus passes between Earth and the Sun, its dark side faces us. Close by, it can look large but show just a sliver of light. For an almost full view we need to see its sunlit face from across the far side of the Sun.",
              "claimIds": [
                "claim.wh97.story2"
              ],
              "sourceIds": [
                "source.wh97.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh97.story3",
          "heading": "One old picture fails",
          "purpose": "A familiar picture of the heavens kept Venus between Earth and the Sun.",
          "modules": [
            {
              "id": "module.wh97.story3",
              "type": "prose",
              "body": "A familiar picture of the heavens kept Venus between Earth and the Sun. That left no way for Galileo to see a nearly full Venus. Copernicus had offered another picture in which Venus and Earth both traveled around the Sun. That worked beautifully. So had Galileo just shown that Earth itself moved?",
              "claimIds": [
                "claim.wh97.story3"
              ],
              "sourceIds": [
                "source.wh97.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh97.story4",
          "heading": "Two pictures still work",
          "purpose": "The astronomer Tycho Brahe had found another way to fit the pieces together.",
          "modules": [
            {
              "id": "module.wh97.story4",
              "type": "prose",
              "body": "The astronomer Tycho Brahe had found another way to fit the pieces together. He kept Earth still and had the Sun travel around it. Venus went around the moving Sun. Follow Venus around that circle. It can still swing to the far side of the Sun and show us an almost full face.",
              "claimIds": [
                "claim.wh97.story4"
              ],
              "sourceIds": [
                "source.wh97.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh97.story5",
          "heading": "Other ways to follow planets",
          "purpose": "Centuries earlier, the Persian mathematician al-Tusi had worked out ways to combine circles to describe motion.",
          "modules": [
            {
              "id": "module.wh97.story5",
              "type": "prose",
              "body": "Centuries earlier, the Persian mathematician al-Tusi had worked out ways to combine circles to describe motion. Similar geometry appears in Copernicus's work. How the ideas traveled remains debated. Independently, Maya astronomers in the Americas kept tables tracking appearances of Venus. A table could help someone predict when to look. A telescope added a new question about the shape they would see.",
              "claimIds": [
                "claim.wh97.story5"
              ],
              "sourceIds": [
                "source.wh97.ref2",
                "source.wh97.ref3",
                "source.wh97.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh97.think",
          "heading": "Your turn",
          "purpose": "Venus could go behind the Sun even with Earth standing still, so either picture allowed a nearly full Venus.",
          "modules": [
            {
              "id": "module.wh97.think1",
              "type": "prompt",
              "promptId": "prompt.wh97.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh97.think2",
              "type": "prompt",
              "promptId": "prompt.wh97.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh97.word1",
          "label": "crescent",
          "kind": "word",
          "primarySectionId": "section.wh97.story1",
          "definition": "The narrow curved shape we see when only a little of a planet's lit side faces us.",
          "gloss": "a curved sliver",
          "featured": true,
          "claimIds": [
            "claim.wh97.story1"
          ],
          "sourceIds": [
            "source.wh97.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh97.story1",
        "section.wh97.story2",
        "section.wh97.story3",
        "section.wh97.story4",
        "section.wh97.story5",
        "section.wh97.think"
      ],
      "claimIds": [
        "claim.wh97.story1",
        "claim.wh97.story2",
        "claim.wh97.story3",
        "claim.wh97.story4",
        "claim.wh97.story5"
      ],
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref2",
        "source.wh97.ref3",
        "source.wh97.ref4"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh97.read",
        "prompt.wh97.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh97.story1",
      "statement": "Point a telescope at Venus on different nights over several months and a strange thing happens.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.story2",
      "statement": "The Sun lights half of Venus at a time.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.story3",
      "statement": "A familiar picture of the heavens kept Venus between Earth and the Sun.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.story4",
      "statement": "The astronomer Tycho Brahe had found another way to fit the pieces together.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.story5",
      "statement": "Centuries earlier, the Persian mathematician al-Tusi had worked out ways to combine circles to describe motion.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref2",
        "source.wh97.ref3",
        "source.wh97.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh97.ref1",
      "title": "Lecture 16: The Starry Messenger",
      "publisher": "Ohio State University, Astronomy",
      "url": "https://www.astronomy.ohio-state.edu/pogge.1/Ast161/Unit3/galileo.html",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Venus phases, apparent diameter and Tychonic alternative. Geometry distinguishes some models. A teaching diagram simplifies the observations.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh97.ref2",
      "title": "Let’s Teach More Accurate and Inclusive History! The Case of Islamic Contributions to Mathematics and Science",
      "publisher": "Kenyon College, mathematics",
      "url": "https://www2.kenyon.edu/Depts/Math/Aydin/Teach/128/3AccurateHistory.pdf#page=7",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Discussion of Hartner and the Tusi couple. Argument for influence from Islamic mathematics. Similarity alone is insufficient.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh97.ref3",
      "title": "Islamic Astronomy",
      "publisher": "Owen Gingerich, hosted at UT Austin",
      "url": "https://www.as.utexas.edu/astronomy/education/spring05/bromm/readings/islam.pdf#page=6",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Maragha models and possible independent invention. Alternative judgment on mathematical transmission.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh97.ref4",
      "title": "UCSB Scholar Presents New Reading of Hieroglyphic Verb, Alters Current Understanding of Maya Ritual Texts",
      "publisher": "University of California, Santa Barbara",
      "url": "https://news.ucsb.edu/2011/013149/ucsb-scholar-presents-new-reading-hieroglyphic-verb-alters-current-understanding-maya",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Discussion of the Dresden Codex Venus pages. Maya records of Venus. Leave the contested verb reading open.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh97.read",
      "lessonId": "lesson.science.observation-and-cosmos",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did a nearly full Venus rule out one old picture of the sky?",
      "hint": "Look again at “Where the sunlight falls”. Where must Venus go for us to see almost all its bright side?",
      "explanation": "The old picture gave Venus no way to reach the far side of the Sun.",
      "options": [
        {
          "label": "That picture put Venus too far from Earth to shine.",
          "feedback": "Look again at “Where the sunlight falls”. Where must Venus go for us to see almost all its bright side?",
          "id": "option.wh97.choice2"
        },
        {
          "label": "That picture had Earth and Venus both circling the Sun.",
          "feedback": "Look again at “Where the sunlight falls”. Where must Venus go for us to see almost all its bright side?",
          "id": "option.wh97.choice3"
        },
        {
          "label": "That picture kept Venus on our side of the Sun.",
          "feedback": "The old picture gave Venus no way to reach the far side of the Sun.",
          "id": "option.wh97.choice1"
        }
      ],
      "bestOptionId": "option.wh97.choice1"
    },
    {
      "id": "prompt.wh97.apply",
      "lessonId": "lesson.science.observation-and-cosmos",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Someone says a nearly full Venus proves Earth moves. How could Tycho’s model explain the same view?",
      "hint": "Look again at “Two pictures still work”. In Tycho's sky, Venus could still…",
      "explanation": "Venus could go behind the Sun even with Earth standing still, so either picture allowed a nearly full Venus."
    }
  ]
};
