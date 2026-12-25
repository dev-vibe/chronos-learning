import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh53Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.india.classical-debate-logic-and-knowledge",
      "status": "draft",
      "legacyAliases": [],
      "title": "Debate, Logic, and Knowledge in Classical India",
      "masthead": "c. 200–700 CE",
      "place": "Classical India",
      "chronology": {
        "startYear": 200,
        "endYear": 700,
        "display": "c. 200–700 CE",
        "approximate": true
      },
      "significance": "What makes a clue good enough to count as proof?",
      "learningOutcome": "Thinkers in India worked out how to test a sign and how to defend a conclusion in front of someone who might spot a mistake.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh53.story1",
          "heading": "Smoke above a hill",
          "purpose": "Ask how two people looking at the same hill could disagree about a hidden fire.",
          "modules": [
            {
              "id": "module.wh53.story1",
              "type": "prose",
              "body": "Imagine standing with a friend at the foot of a hill in India. A thin gray curl rises above the trees. You point to the hill and say there’s a fire up there.\n\nYour friend can see the very same curl. Neither of you can see a flame. How could you convince your friend without climbing up to look?",
              "claimIds": [
                "claim.wh53.story1"
              ],
              "sourceIds": [
                "source.wh53.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh53.story2",
          "heading": "A problem for debaters",
          "purpose": "Connect a shared puzzle to a larger disagreement about what makes someone the same person over time.",
          "modules": [
            {
              "id": "module.wh53.story2",
              "type": "prose",
              "body": "In the early centuries CE, thinkers in India argued about questions much harder to settle than the one about the hill. Your body has changed since you were a baby. Even your thoughts change from moment to moment. Is there a part of you that stays the same?\n\nThinkers from a school called Nyāya defended the idea of a lasting self. Buddhist thinkers challenged it. Yet both traditions used smoke and fire to explore a question they had in common. What makes a good reason?",
              "claimIds": [
                "claim.wh53.story2"
              ],
              "sourceIds": [
                "source.wh53.ref1",
                "source.wh53.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh53.story3",
          "heading": "Checking the first step",
          "purpose": "Let the listener question whether the sign is really present.",
          "modules": [
            {
              "id": "module.wh53.story3",
              "type": "prose",
              "body": "The Nyāya Sūtra, a book that gives rules for debate, breaks an argument into five steps. Try the first two aloud. First, make your claim. There’s a fire on the hill. Second, give your reason. You can see smoke rising from it.\n\nYour friend stops you there. Could that be morning mist?\n\nIf it’s mist, you have to give up your reason. There could still be a fire on the hill. You’ve just lost your way of telling.",
              "claimIds": [
                "claim.wh53.story3"
              ],
              "sourceIds": [
                "source.wh53.ref1",
                "source.wh53.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh53.story4",
          "heading": "A fire in the kitchen",
          "purpose": "Use a familiar example to connect the visible sign to a hidden cause and complete the five moves.",
          "modules": [
            {
              "id": "module.wh53.story4",
              "type": "prose",
              "body": "Say you get a better look and both agree it’s smoke. For the third step, give a rule and an example. Wherever smoke rises, something is burning. Think of the kitchen fire. You’ve both watched smoke curl up from the burning wood.\n\nFourth, bring the rule back to this hill. The same sign you saw in the kitchen is rising above the trees. Fifth, draw your conclusion. There’s a fire on the hill.\n\nYou’ve ended with the words you started with. This time your friend can follow you from the smoke you see to the fire you can’t see. That’s an [[inference]].",
              "claimIds": [
                "claim.wh53.story4"
              ],
              "sourceIds": [
                "source.wh53.ref1",
                "source.wh53.ref2"
              ]
            },
            {
              "id": "module.wh53.evidence",
              "type": "knowledge",
              "eyebrow": "Why did the river rise?",
              "title": "Why did the river rise?",
              "body": "Around 450 CE, a Nyāya writer named Vātsyāyana discussed a puzzle about a river. Try it with your friend. Where can you keep the clue but throw out the rule, at the hill or at the river?",
              "items": [
                {
                  "label": "The hill",
                  "detail": "Your rule says smoke means fire. Up close, the gray curl turns out to be mist."
                },
                {
                  "label": "The river",
                  "detail": "Your friend’s rule says a rise in the river means it rained upstream. The river has risen. Yet it’s been dry all week upstream, and a new dam downstream is holding back the water."
                },
                {
                  "label": "A second look",
                  "detail": "Vātsyāyana asks how fast the water is rushing past. Is it sweeping along foam, leaves, bits of wood and even fallen fruit?"
                }
              ],
              "sourceIds": [
                "source.wh53.ref1",
                "source.wh53.ref3"
              ],
              "claimIds": [
                "claim.wh53.clue1",
                "claim.wh53.clue2",
                "claim.wh53.clue3",
                "claim.wh53.finding"
              ]
            },
            {
              "id": "module.wh53.finding",
              "type": "prose",
              "body": "The river breaks your friend’s rule. A dam can raise the water without a drop of rain. That’s why Vātsyāyana looked for more clues in the current. On the hill, the rule about smoke hasn’t had a fair test yet. In that case, all you saw was mist.",
              "sourceIds": [
                "source.wh53.ref1",
                "source.wh53.ref3"
              ],
              "claimIds": [
                "claim.wh53.clue1",
                "claim.wh53.clue2",
                "claim.wh53.clue3",
                "claim.wh53.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh53.story5",
          "heading": "Convincing someone else",
          "purpose": "Use Dignāga’s paired examples to test the hill argument from a listener’s point of view.",
          "modules": [
            {
              "id": "module.wh53.story5",
              "type": "prose",
              "body": "Around 500 CE, the Buddhist thinker Dignāga gave one chapter of a book to working something out for yourself and another to explaining it to someone else. He asked speakers to give two examples. One shows the link you’re counting on. The other shows a case where both things are missing.\n\nTry his approach. The kitchen has both fire and smoke. Now picture a still lake with neither. What could your friend find there that would break the rule?\n\nReal smoke rising from a spot where nothing was burning would do it. Mist over the lake wouldn’t count.",
              "claimIds": [
                "claim.wh53.story5"
              ],
              "sourceIds": [
                "source.wh53.ref1",
                "source.wh53.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh53.think",
          "heading": "Your turn",
          "purpose": "A broken water pipe or someone using a hose could leave the same wet street.",
          "modules": [
            {
              "id": "module.wh53.think1",
              "type": "prompt",
              "promptId": "prompt.wh53.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh53.think2",
              "type": "prompt",
              "promptId": "prompt.wh53.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh53.word1",
          "label": "inference",
          "kind": "word",
          "primarySectionId": "section.wh53.story4",
          "definition": "A conclusion you reach by reasoning from something you already know or observe.",
          "gloss": "working something out from signs",
          "featured": true,
          "claimIds": [
            "claim.wh53.story4"
          ],
          "sourceIds": [
            "source.wh53.ref1",
            "source.wh53.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh53.story1",
        "section.wh53.story2",
        "section.wh53.story3",
        "section.wh53.story4",
        "section.wh53.story5",
        "section.wh53.think"
      ],
      "claimIds": [
        "claim.wh53.story1",
        "claim.wh53.story2",
        "claim.wh53.story3",
        "claim.wh53.story4",
        "claim.wh53.story5",
        "claim.wh53.clue1",
        "claim.wh53.clue2",
        "claim.wh53.clue3",
        "claim.wh53.finding"
      ],
      "sourceIds": [
        "source.wh53.ref1",
        "source.wh53.ref2",
        "source.wh53.ref3"
      ],
      "mediaIds": [
        "media.wh53.hero"
      ],
      "promptIds": [
        "prompt.wh53.read",
        "prompt.wh53.apply"
      ],
      "heroMediaId": "media.wh53.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined scene from the Nyāya puzzle. The students can see the kitchen fire up close. The hill hides what’s making the distant plume."
    }
  ],
  "claims": [
    {
      "id": "claim.wh53.story1",
      "statement": "In a traditional Nyāya example, smoke on a hill is a sign of fire there.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh53.story2",
      "statement": "Nyāya and Buddhist thinkers debated whether people have an enduring self.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1",
        "source.wh53.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh53.story3",
      "statement": "The Nyāya Sūtra describes a five-part argument that begins with a claim and a reason.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1",
        "source.wh53.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh53.story4",
      "statement": "The kitchen hearth illustrates the link between smoke and fire in the Nyāya hill argument.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1",
        "source.wh53.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh53.story5",
      "statement": "The Buddhist thinker Dignāga devoted separate chapters to reasoning for oneself and expressing an argument for someone else.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1",
        "source.wh53.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh53.clue1",
      "statement": "The hill — Your rule says smoke means fire. Up close, the gray curl turns out to be mist.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1",
        "source.wh53.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh53.clue2",
      "statement": "The river — Your friend’s rule says a rise in the river means it rained upstream. The river has risen. Yet it’s been dry all week upstream, and a new dam downstream is holding back the water.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1",
        "source.wh53.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh53.clue3",
      "statement": "A second look — Vātsyāyana asks how fast the water is rushing past. Is it sweeping along foam, leaves, bits of wood and even fallen fruit?",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1",
        "source.wh53.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh53.finding",
      "statement": "The river breaks your friend’s rule. A dam can raise the water without a drop of rain. That’s why Vātsyāyana looked for more clues in the current. On the hill, the rule about smoke hasn’t had a fair test yet. In that case, all you saw was mist.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1",
        "source.wh53.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh53.ref1",
      "title": "Nyaya | Internet Encyclopedia of Philosophy",
      "publisher": "Internet Encyclopedia of Philosophy",
      "url": "https://iep.utm.edu/nyaya/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Introduction dates Vātsyāyana to about 450 CE. Section 1.b.i–iii distinguishes the sign from its link to the conclusion and gives the five steps, kitchen, hill and lake. Section 2.a surveys disputes about a lasting self.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh53.ref2",
      "title": "Logic in Classical Indian Philosophy",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/entries/logic-India/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Section 3.1.3 dates the early Nyāya debate text and identifies smoke and fire in the Buddhist Hetu-vidyā. Section 3.2 discusses Nyāya Sūtra 1.1.32–39. Sections 4 and 4.1 date Dignāga, identify chapters 2 and 3 of Pramāṇa-samuccaya and explain the paired examples.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh53.ref3",
      "title": "Nyāya Sūtra 2.1.37–38 with Vātsyāyana’s commentary, in Cārvāka/Lokāyata, Indian Council of Philosophical Research, 1990",
      "publisher": "Nyāya Sūtra 2.1.37–38 with Vātsyāyana’s commentary, in Cārvāka/Lokāyata, Indian Council of Philosophical Research, 1990",
      "url": "https://ignca.gov.in/Asi_data/78783.pdf#page=99",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Printed pp. 76–78, Critical Examination of Inference. The commentary on 2.1.37 raises an embankment as another cause of high water. The reply under 2.1.38 considers speed, foam, fruit, leaves and wood."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh53.read",
      "lessonId": "lesson.india.classical-debate-logic-and-knowledge",
      "kind": "supported-selection",
      "required": true,
      "question": "Why bring up a kitchen when the argument is about a hill?",
      "hint": "Look again at “A fire in the kitchen”.",
      "explanation": "A familiar fire makes the link clear before you use it where the flames are hidden.",
      "options": [
        {
          "label": "A listener can learn which way the wind blows there.",
          "feedback": "Look again at “A fire in the kitchen”. Think about the two things you can see together in a kitchen.",
          "id": "option.wh53.choice2"
        },
        {
          "label": "A listener can test whether cooking is the only cause of fire.",
          "feedback": "Look again at “A fire in the kitchen”. Think about the two things you can see together in a kitchen.",
          "id": "option.wh53.choice3"
        },
        {
          "label": "A listener can see the link between smoke and fire there.",
          "feedback": "A familiar fire makes the link clear before you use it where the flames are hidden.",
          "id": "option.wh53.choice1"
        }
      ],
      "bestOptionId": "option.wh53.choice1"
    },
    {
      "id": "prompt.wh53.apply",
      "lessonId": "lesson.india.classical-debate-logic-and-knowledge",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a friend says the street is wet, so it must have rained. What could you point out to make your friend think again?",
      "hint": "Look again at “Convincing someone else”. Can you wet a street without rain?",
      "explanation": "A broken water pipe or someone using a hose could leave the same wet street."
    }
  ],
  "cards": [
    {
      "id": "card.wh53.story",
      "title": "Smoke on the Hill",
      "category": "idea",
      "cardClass": "foundation",
      "date": {
        "startYear": 200,
        "endYear": 700,
        "display": "c. 200–700 CE",
        "approximate": true
      },
      "place": "Classical India",
      "significance": "An Indian puzzle about a hidden fire shows how a listener can test a reason.",
      "revealTitle": "Smoke on the Hill",
      "revealBody": "You followed an argument from the hill to the kitchen and back. At the river, you saw how a clue could be real and still lead you astray.",
      "depictionLabel": "Reconstruction · Smoke on the Hill",
      "facts": [
        "A Nyāya argument can begin and end with the same claim.",
        "A kitchen fire gives two people a familiar example of smoke rising from burning wood.",
        "Vātsyāyana paid attention to the fruit and leaves rushing past in a swollen river.",
        "Dignāga asked speakers to give a contrasting example as well as a matching one."
      ],
      "lessonIds": [
        "lesson.india.classical-debate-logic-and-knowledge"
      ],
      "sourceIds": [
        "source.wh53.ref1",
        "source.wh53.ref2",
        "source.wh53.ref3"
      ],
      "mediaId": "media.wh53.hero",
      "unlockLessonId": "lesson.india.classical-debate-logic-and-knowledge",
      "recallPrompt": "Why can a dam spoil a rule about rain when mist can’t spoil a rule about smoke?"
    }
  ],
  "media": [
    {
      "id": "media.wh53.hero",
      "locator": mediaLocator('media.wh53.hero'),
      "alt": "One student points toward a thin plume of smoke on a hill while the other looks on. A fire burns under a pot nearby.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Smoke on the Hill",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh53.ref1"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/india-classical-debate-logic-and-knowledge.md#image-lifecycle"
    }
  ]
};
