import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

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
          "purpose": "Follow a question from a former pupil to an unexpected pair of observations.",
          "modules": [
            {
              "id": "module.wh97.story1",
              "type": "prose",
              "body": "In Italy in December 1610, a former pupil sent Galileo a question. Had he seen Venus change shape like the Moon?\n\nOn December 30, Galileo wrote back to Benedetto Castelli. Through his telescope, Venus had at first looked like a tiny round disk. Then it had looked like half a disk for days on end. Now the ends were curling into the pointed tips of a [[crescent]].\n\nHere was the puzzle. As the bright part thinned, the planet looked bigger.",
              "claimIds": [
                "claim.wh97.story1"
              ],
              "sourceIds": [
                "source.wh97.ref1",
                "source.wh97.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh97.story2",
          "heading": "Where the sunlight falls",
          "purpose": "Use distance and the direction of sunlight to explain what a telescope reveals.",
          "modules": [
            {
              "id": "module.wh97.story2",
              "type": "prose",
              "body": "Imagine holding an orange between your eyes and a lamp. The lamp lights half the orange, but the side facing you is mostly dark. Move the orange past the lamp, a little to one side. Now you see almost all the bright half. The orange also looks smaller because it’s farther away.\n\nSunlight does the same thing to Venus. A big, thin crescent puts Venus close to Earth. A small, nearly full disk puts it on the far side of the Sun.",
              "claimIds": [
                "claim.wh97.story2"
              ],
              "sourceIds": [
                "source.wh97.ref1",
                "source.wh97.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh97.story3",
          "heading": "One old picture fails",
          "purpose": "Test a model by looking for a sight it rules out.",
          "modules": [
            {
              "id": "module.wh97.story3",
              "type": "prose",
              "body": "Which view would have surprised an astronomer who followed Ptolemy? The little round one.\n\nIn the usual version of Ptolemy’s model, Venus went around a small circle that stayed on our side of the Sun. That path could give us a crescent. It could never bring nearly the whole sunlit face into view.\n\nCopernicus had put both Earth and Venus in orbit around the Sun. His model passed the test. Had Galileo just proved that Earth moves?",
              "claimIds": [
                "claim.wh97.story3"
              ],
              "sourceIds": [
                "source.wh97.ref1",
                "source.wh97.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh97.story4",
          "heading": "Two pictures still work",
          "purpose": "Find the feature two rival explanations share.",
          "modules": [
            {
              "id": "module.wh97.story4",
              "type": "prose",
              "body": "Try acting out a third model, one that astronomer Tycho Brahe had proposed years earlier. Stand still as Earth. Ask a friend to walk around you as the Sun. A second friend plays Venus and circles the moving Sun.\n\nWatch Venus swing around to the far side of your friend. If your friend shone like the Sun, you’d now see nearly all of Venus’s bright side. You haven’t taken a step.\n\nSo Castelli’s question had a clear answer. Venus did change shape. Deciding whether Earth moved would take other evidence.",
              "claimIds": [
                "claim.wh97.story4"
              ],
              "sourceIds": [
                "source.wh97.ref1",
                "source.wh97.ref5",
                "source.wh97.ref6"
              ]
            },
            {
              "id": "module.wh97.evidence",
              "type": "knowledge",
              "eyebrow": "The two half planets",
              "title": "The two half planets",
              "body": "Put these four views in order from October to late December 1610. They’re reconstructed from Galileo’s account and calculations of what Venus looked like. Venus was coming closer to Earth throughout this stretch. Which two views would be hardest to sort if you knew only the shape?",
              "items": [
                {
                  "label": "A",
                  "detail": "The bright part looks like a semicircle. The disk looks wider than in D."
                },
                {
                  "label": "B",
                  "detail": "A tiny disk looks round through the telescope."
                },
                {
                  "label": "C",
                  "detail": "The edge curves inward between two pointed tips. The span from tip to tip is the largest of the four."
                },
                {
                  "label": "D",
                  "detail": "The bright part looks like a semicircle. The disk is larger than in B."
                }
              ],
              "sourceIds": [
                "source.wh97.ref1",
                "source.wh97.ref5"
              ],
              "claimIds": [
                "claim.wh97.clue1",
                "claim.wh97.clue2",
                "claim.wh97.clue3",
                "claim.wh97.clue4",
                "claim.wh97.finding"
              ]
            },
            {
              "id": "module.wh97.finding",
              "type": "prose",
              "body": "B, D, A, C. The tiny round disk comes first and the broad crescent last. D and A both look about half lit. The wider disk in A means Venus was closer, so A comes later. Even while the shape seemed to stand still, the changing size gave the motion away.",
              "sourceIds": [
                "source.wh97.ref1",
                "source.wh97.ref5"
              ],
              "claimIds": [
                "claim.wh97.clue1",
                "claim.wh97.clue2",
                "claim.wh97.clue3",
                "claim.wh97.clue4",
                "claim.wh97.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh97.story5",
          "heading": "Other ways to follow planets",
          "purpose": "Compare what a table of dates, a geometrical drawing and a telescope can tell us.",
          "modules": [
            {
              "id": "module.wh97.story5",
              "type": "prose",
              "body": "Centuries before Galileo, Maya astronomers in the Americas tracked when Venus appeared in the sky. Their work survives in a six-page table in a book called the Dresden Codex. A reader could use the dates to predict when to look for Venus. Imagine adding a column for the shape a telescope would reveal.\n\nIn the 1200s, the Persian mathematician al-Tusi tackled another puzzle. Could two circular motions make a point travel in a straight line? He showed how. Centuries later, a diagram in a book by Copernicus even had matching letters at five points. Historians still debate whether the idea reached him or he worked it out himself.",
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
            "source.wh97.ref1",
            "source.wh97.ref5"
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
        "claim.wh97.story5",
        "claim.wh97.clue1",
        "claim.wh97.clue2",
        "claim.wh97.clue3",
        "claim.wh97.clue4",
        "claim.wh97.finding"
      ],
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref5",
        "source.wh97.ref6",
        "source.wh97.ref2",
        "source.wh97.ref3",
        "source.wh97.ref4"
      ],
      "mediaIds": [
        "media.wh97.hero"
      ],
      "promptIds": [
        "prompt.wh97.read",
        "prompt.wh97.apply"
      ],
      "heroMediaId": "media.wh97.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view of Galileo following Venus at dusk in Florence in 1610. The two sketches bring different evenings together."
    }
  ],
  "claims": [
    {
      "id": "claim.wh97.story1",
      "statement": "On 30 December 1610 Galileo wrote to Benedetto Castelli describing the changing appearance of Venus.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.story2",
      "statement": "Venus appears larger as a nearby crescent than it does when nearly full on the far side of the Sun.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.story3",
      "statement": "The prevailing Ptolemaic arrangement placed the path of Venus between Earth and the Sun, ruling out a nearly full phase.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.story4",
      "statement": "Tycho Brahe’s model allowed the observed phases of Venus while holding Earth still.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref5",
        "source.wh97.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.story5",
      "statement": "The Maya manuscript known as the Dresden Codex contains a six-page table tracking Venus.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref2",
        "source.wh97.ref3",
        "source.wh97.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.clue1",
      "statement": "A — The bright part looks like a semicircle. The disk looks wider than in D.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.clue2",
      "statement": "B — A tiny disk looks round through the telescope.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.clue3",
      "statement": "C — The edge curves inward between two pointed tips. The span from tip to tip is the largest of the four.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.clue4",
      "statement": "D — The bright part looks like a semicircle. The disk is larger than in B.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh97.finding",
      "statement": "B, D, A, C. The tiny round disk comes first and the broad crescent last. D and A both look about half lit. The wider disk in A means Venus was closer, so A comes later. Even while the shape seemed to stand still, the changing size gave the motion away.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref5"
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
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Richard Pogge, “Galileo’s Telescope” and “The Phases of Venus”. The sequence of phases and apparent diameters conflicts with the prevailing Ptolemaic arrangement and fits both Copernicus and Tycho.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh97.ref2",
      "title": "Let’s Teach More Accurate and Inclusive History! The Case of Islamic Contributions to Mathematics and Science",
      "publisher": "Kenyon College, mathematics",
      "url": "https://www2.kenyon.edu/Depts/Math/Aydin/Teach/128/3AccurateHistory.pdf#page=7",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Nuh Aydin, p. 345, discussion of Hartner. Al-Tusi generated straight motion from two circular motions. Hartner compares corresponding letters at five points in the diagrams and argues for borrowing.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh97.ref3",
      "title": "Islamic Astronomy",
      "publisher": "Owen Gingerich, hosted at UT Austin",
      "url": "https://www.as.utexas.edu/astronomy/education/spring05/bromm/readings/islam.pdf#page=6",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Owen Gingerich, pp. 6–7, Maragha and “Influence on Copernicus?” The 13th-century observatory was in present-day Iran. Related geometry in Copernicus’s work leaves room for independent discovery.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh97.ref4",
      "title": "UCSB Scholar Presents New Reading of Hieroglyphic Verb, Alters Current Understanding of Maya Ritual Texts",
      "publisher": "University of California, Santa Barbara",
      "url": "https://news.ucsb.edu/2011/013149/ucsb-scholar-presents-new-reading-hieroglyphic-verb-alters-current-understanding-maya",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Andrea Estrada, second paragraph after the byline. The Dresden Codex includes six pages tracking appearances of Venus. The lesson does not rely on the proposed new reading of a verb.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh97.ref5",
      "title": "Galileo and the Discovery of the Phases of Venus",
      "publisher": "Galileo and the Discovery of the Phases of Venus",
      "url": "https://sites.pitt.edu/~pap7/galileo%20and%20the%20discovery%20of%20the%20phases%20of%20Venus.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Paolo Palmieri, Journal for the History of Astronomy 32 (2001), pp. 109–116, figures 1 and 3–8, notes 10–11. Castelli’s question, the replies of 30 December 1610, the lingering half phase, the predicted morning crescent and the geometry of competing arrangements. Figures 4–5 reconstruct relative sizes, not individual observing notes."
    },
    {
      "id": "source.wh97.ref6",
      "title": "The Tychonic Model of the World",
      "publisher": "The Tychonic Model of the World",
      "url": "https://people.clas.ufl.edu/ufhatch/2022/07/28/the-tychonic-model-of-the-world/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Robert Hatch, University of Florida, text below the drawing. The Sun circles a stationary Earth while the planets circle the Sun. The model retains Copernicus’s positions for Venus and Mercury."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh97.read",
      "lessonId": "lesson.science.observation-and-cosmos",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did a nearly full Venus rule out one old picture of the sky?",
      "hint": "Look again at “Where the sunlight falls”.",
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
  ],
  "cards": [
    {
      "id": "card.wh97.story",
      "title": "Galileo’s December letter",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1500,
        "endYear": 1650,
        "display": "c. 1500–1650 CE",
        "approximate": true
      },
      "place": "Italy, Persia and the Maya world",
      "significance": "Galileo’s letter gave another observer a way to test what would happen next.",
      "revealTitle": "Galileo’s December letter",
      "revealBody": "Galileo expected the evening crescent to grow thinner. When Venus appeared again in the morning, its pointed tips would face the other way. Castelli could check the prediction by comparing the two views.",
      "depictionLabel": "Reconstruction · Galileo’s December letter",
      "facts": [
        "Benedetto Castelli had asked whether Venus showed phases like the Moon.",
        "Galileo replied on December 30, 1610.",
        "He sent the same findings to the astronomer Clavius that day.",
        "Galileo later estimated that Venus had looked half lit for about a month."
      ],
      "lessonIds": [
        "lesson.science.observation-and-cosmos"
      ],
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref5",
        "source.wh97.ref6",
        "source.wh97.ref2",
        "source.wh97.ref3",
        "source.wh97.ref4"
      ],
      "mediaId": "media.wh97.hero",
      "unlockLessonId": "lesson.science.observation-and-cosmos",
      "recallPrompt": "What could Castelli look for in the morning sky to check Galileo’s prediction?"
    }
  ],
  "media": [
    {
      "id": "media.wh97.hero",
      "locator": mediaLocator('media.wh97.hero'),
      "alt": "An observer steadies a long brown telescope above Florence’s rooftops. On the stone sill, a sheet of paper shows a large crescent and a smaller circle.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Galileo’s December letter",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh97.ref1",
        "source.wh97.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/science-observation-and-cosmos.md#image-lifecycle"
    }
  ]
};
