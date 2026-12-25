import type { AuthoredContentModule } from '../assemble';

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
          "purpose": "The Nyaya hill example asks whether smoke on a hill gives a reason to infer a fire that is out of sight.",
          "modules": [
            {
              "id": "module.wh53.story1",
              "type": "prose",
              "body": "Imagine standing with a friend at the foot of a hill. Something gray is curling up beyond the top. You’re ready to say there’s a fire over there. Your friend wants to know how you can possibly tell when neither of you can see a single flame.",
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
          "purpose": "Teachers in ancient India used puzzles like this one to train people to argue carefully.",
          "modules": [
            {
              "id": "module.wh53.story2",
              "type": "prose",
              "body": "Teachers in ancient India used puzzles like this one to train people to argue carefully. They debated matters as large as what makes a person who they are. Before two people could settle a dispute like that, they needed some way to agree on what counted as a good reason.",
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
          "purpose": "One tradition, called Nyāya, taught a method that takes a listener through an argument step by step.",
          "modules": [
            {
              "id": "module.wh53.story3",
              "type": "prose",
              "body": "One tradition, called Nyāya, taught a method that takes a listener through an argument step by step. Start with the claim that there’s a fire on the hill. Your reason is the smoke. Right away your friend could stop you. Suppose a herd of cattle had kicked up a cloud of dust. Did you really see smoke?",
              "claimIds": [
                "claim.wh53.story3"
              ],
              "sourceIds": [
                "source.wh53.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh53.story4",
          "heading": "A fire in the kitchen",
          "purpose": "Say you get a better look and both agree it’s smoke.",
          "modules": [
            {
              "id": "module.wh53.story4",
              "type": "prose",
              "body": "Say you get a better look and both agree it’s smoke. Now explain why that matters. Smoke comes from fire. Think of a kitchen where you can see both the burning wood and the smoke above it. The same connection holds on the hill. That’s how you reach the hidden fire by [[inference]].",
              "claimIds": [
                "claim.wh53.story4"
              ],
              "sourceIds": [
                "source.wh53.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh53.story5",
          "heading": "Convincing someone else",
          "purpose": "The Buddhist thinker Dignāga distinguished working something out for yourself from explaining it to another person.",
          "modules": [
            {
              "id": "module.wh53.story5",
              "type": "prose",
              "body": "The Buddhist thinker Dignāga distinguished working something out for yourself from explaining it to another person. In your own head you might leap straight from smoke to fire. A listener can ask you to slow down. Even after agreeing about the smoke, your friend could still try to think of a place where smoke appeared without anything burning.",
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
            "source.wh53.ref1"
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
        "claim.wh53.story5"
      ],
      "sourceIds": [
        "source.wh53.ref1",
        "source.wh53.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh53.read",
        "prompt.wh53.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh53.story1",
      "statement": "The Nyaya hill example asks whether smoke on a hill gives a reason to infer a fire that is out of sight.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh53.story2",
      "statement": "Teachers in ancient India used puzzles like this one to train people to argue carefully.",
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
      "statement": "One tradition, called Nyāya, taught a method that takes a listener through an argument step by step.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh53.story4",
      "statement": "Say you get a better look and both agree it’s smoke.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh53.story5",
      "statement": "The Buddhist thinker Dignāga distinguished working something out for yourself from explaining it to another person.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh53.ref1",
        "source.wh53.ref2"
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
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Inference, five-step mountain proof and kitchen example. Distinguishes a sign on the hill from the general link. A synthesis across centuries.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh53.ref2",
      "title": "Logic in Classical Indian Philosophy",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/entries/logic-India/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Early classification of inferences, fire from smoke and lion from roar. Establishes multiple uses in debate. Shared examples alone do not settle school differences.",
      "reviewStatus": "review-required"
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
  ]
};
