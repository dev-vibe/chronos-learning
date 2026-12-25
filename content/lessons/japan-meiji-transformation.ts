import type { AuthoredContentModule } from '../assemble';

export const wh128Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.japan.meiji-transformation",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Meiji Transformation",
      "masthead": "1853–1912 CE",
      "place": "Japan, from Edo Bay to the Korean coast",
      "chronology": {
        "startYear": 1853,
        "endYear": 1912,
        "display": "1853–1912 CE",
        "approximate": false
      },
      "significance": "Why would Japan's leaders want the technology of the navy pressing them to open their ports?",
      "learningOutcome": "Foreign pressure gave reformers an urgent reason to reshape government. Japanese leaders adapted ideas from abroad to build industries, schools and an army, then used their power against neighbors.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh128.story1",
          "heading": "A train and warships",
          "purpose": "The American ships carried a little railroad.",
          "modules": [
            {
              "id": "module.wh128.story1",
              "type": "prose",
              "body": "The American ships carried a little railroad. In 1854 Commodore Matthew Perry brought Japanese officials a working model of a steam locomotive among his gifts. The technology that made the train so interesting was also out in the bay, powering some of the warships that had brought it there.",
              "claimIds": [
                "claim.wh128.story1"
              ],
              "sourceIds": [
                "source.wh128.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh128.story2",
          "heading": "Why the ships needed land",
          "purpose": "Steamships could keep going even when the wind died.",
          "modules": [
            {
              "id": "module.wh128.story2",
              "type": "prose",
              "body": "Steamships could keep going even when the wind died. They also burned through supplies of coal. American officials wanted places in Japan where ships crossing the Pacific could stop for fuel and help. Japan’s military government, the shogunate, had long restricted trade with outsiders. Perry’s fleet made refusing much harder.",
              "claimIds": [
                "claim.wh128.story2"
              ],
              "sourceIds": [
                "source.wh128.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh128.story3",
          "heading": "The emperor’s new government",
          "purpose": "Many Japanese leaders argued over how to face the foreign powers.",
          "modules": [
            {
              "id": "module.wh128.story3",
              "type": "prose",
              "body": "Many Japanese leaders argued over how to face the foreign powers. In 1868 opponents of the shogunate put the young emperor Meiji at the head of a new government. Its leaders announced their aims in an oath. One promise was particularly ambitious. They would look anywhere in the world for knowledge that could help them govern.",
              "claimIds": [
                "claim.wh128.story3"
              ],
              "sourceIds": [
                "source.wh128.ref2",
                "source.wh128.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh128.story4",
          "heading": "A railway big enough to ride",
          "purpose": "Full-sized trains began carrying passengers between Japanese cities.",
          "modules": [
            {
              "id": "module.wh128.story4",
              "type": "prose",
              "body": "Full-sized trains began carrying passengers between Japanese cities. New schools taught children skills the government wanted more people to share. Young men faced [[conscription]], a law that could require them to leave home for military service. A stronger state could get people and goods where it wanted them much faster.",
              "claimIds": [
                "claim.wh128.story4"
              ],
              "sourceIds": [
                "source.wh128.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh128.story5",
          "heading": "Pressure on another coast",
          "purpose": "Perry’s arrival had shown how hard it was to resist a foreign fleet.",
          "modules": [
            {
              "id": "module.wh128.story5",
              "type": "prose",
              "body": "Perry’s arrival had shown how hard it was to resist a foreign fleet. A stronger military could help keep other countries from dictating terms. Japan’s leaders also used that strength to pressure Korea into opening ports. Learning to build and operate steamships gave them new choices. They chose to use some of those ships much as Perry had used his.",
              "claimIds": [
                "claim.wh128.story5"
              ],
              "sourceIds": [
                "source.wh128.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh128.think",
          "heading": "Your turn",
          "purpose": "Learning to run or repair engines would let local crews operate ships themselves.",
          "modules": [
            {
              "id": "module.wh128.think1",
              "type": "prompt",
              "promptId": "prompt.wh128.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh128.think2",
              "type": "prompt",
              "promptId": "prompt.wh128.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh128.word1",
          "label": "conscription",
          "kind": "word",
          "primarySectionId": "section.wh128.story4",
          "definition": "A system in which the government can order people to serve in the armed forces.",
          "gloss": "required military service",
          "featured": true,
          "claimIds": [
            "claim.wh128.story4"
          ],
          "sourceIds": [
            "source.wh128.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh128.story1",
        "section.wh128.story2",
        "section.wh128.story3",
        "section.wh128.story4",
        "section.wh128.story5",
        "section.wh128.think"
      ],
      "claimIds": [
        "claim.wh128.story1",
        "claim.wh128.story2",
        "claim.wh128.story3",
        "claim.wh128.story4",
        "claim.wh128.story5"
      ],
      "sourceIds": [
        "source.wh128.ref1",
        "source.wh128.ref2",
        "source.wh128.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh128.read",
        "prompt.wh128.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh128.story1",
      "statement": "The American ships carried a little railroad.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh128.story2",
      "statement": "Steamships could keep going even when the wind died.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh128.story3",
      "statement": "Many Japanese leaders argued over how to face the foreign powers.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref2",
        "source.wh128.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh128.story4",
      "statement": "Full-sized trains began carrying passengers between Japanese cities.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh128.story5",
      "statement": "Perry’s arrival had shown how hard it was to resist a foreign fleet.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh128.ref1",
      "title": "The United States and the Opening to Japan",
      "publisher": "US Department of State, Office of the Historian",
      "url": "https://history.state.gov/milestones/1830-1860/opening-to-japan",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Perry, coaling stations and gifts. US intentions and earlier contacts. Diplomatic retrospective.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh128.ref2",
      "title": "charter_oath_1868",
      "publisher": "Columbia University, Asia for Educators",
      "url": "https://afe.easia.columbia.edu/ps/japan/charter_oath_1868.pdf#page=1",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Charter Oath, 1868, clause 5. Declared purpose of acquiring knowledge. No measure of support.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh128.ref3",
      "title": "Key Points | Asia for Educators | Columbia University",
      "publisher": "Columbia University, Asia for Educators",
      "url": "https://afe.easia.columbia.edu/main_pop/kpct/kp_1750-1919.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Japan and the West, military service, education and Korean relations. Timing and institutional shifts. National summary.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh128.read",
      "lessonId": "lesson.japan.meiji-transformation",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did American steamships need places to stop in Japan?",
      "hint": "Look again at “Why the ships needed land”. Think about what a steam engine used up on the way.",
      "explanation": "Steamships could travel without wind as long as they could get enough fuel.",
      "options": [
        {
          "label": "They needed passengers to pay for the return trip.",
          "feedback": "Look again at “Why the ships needed land”. Think about what a steam engine used up on the way.",
          "id": "option.wh128.choice3"
        },
        {
          "label": "They needed fresh supplies of coal during long crossings.",
          "feedback": "Steamships could travel without wind as long as they could get enough fuel.",
          "id": "option.wh128.choice1"
        },
        {
          "label": "They needed wind to drive their engines across the ocean.",
          "feedback": "Look again at “Why the ships needed land”. Think about what a steam engine used up on the way.",
          "id": "option.wh128.choice2"
        }
      ],
      "bestOptionId": "option.wh128.choice1"
    },
    {
      "id": "prompt.wh128.apply",
      "lessonId": "lesson.japan.meiji-transformation",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you ran a Japanese port after Perry’s visit. What would you want to learn about steamships to make your country less dependent on foreign crews?",
      "hint": "Look again at “The emperor’s new government”. What did the new government hope to learn abroad?",
      "explanation": "Learning to run or repair engines would let local crews operate ships themselves."
    }
  ]
};
