import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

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
          "purpose": "Follow one passenger around a tiny track on the shore of Edo Bay.",
          "modules": [
            {
              "id": "module.wh128.story1",
              "type": "prose",
              "body": "In 1854 a Japanese official took a train ride at Yokohama. His seat was on the roof. He gripped the edge as his robes flew out behind him. The carriage was far too small for him to sit inside.\n\nAmerican Commodore Matthew Perry had brought this working model as a gift. It ran in a circle by the shore. Out in Edo Bay, the same force that turned its wheels powered some of Perry’s warships. Steam could carry a passenger or bring a navy right up to your coast.",
              "claimIds": [
                "claim.wh128.story1"
              ],
              "sourceIds": [
                "source.wh128.ref1",
                "source.wh128.ref3",
                "source.wh128.ref4",
                "source.wh128.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh128.story2",
          "heading": "Why the ships needed land",
          "purpose": "Find the weakness in a fleet that could travel without wind.",
          "modules": [
            {
              "id": "module.wh128.story2",
              "type": "prose",
              "body": "Steamships could keep moving even when the wind died. But every mile under steam burned coal. American captains crossing the Pacific to China needed places to load more.\n\nJapan’s military government, the Tokugawa shogunate, allowed some foreign trade. Dutch and Chinese merchants already came to Japan. Who else could stop there was for the shogunate to decide.\n\nPerry challenged that power in 1853. When he returned with a larger fleet the following year, the shogunate agreed to let American ships take on fuel and supplies at two ports.",
              "claimIds": [
                "claim.wh128.story2"
              ],
              "sourceIds": [
                "source.wh128.ref1",
                "source.wh128.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh128.story3",
          "heading": "The emperor’s new government",
          "purpose": "Explore how learning from foreign powers could help Japan rely on its own crews.",
          "modules": [
            {
              "id": "module.wh128.story3",
              "type": "prose",
              "body": "As more foreign powers demanded treaties, some samurai lost faith in the shogunate. In 1868 they helped overthrow it. The new leaders governed in the name of Emperor Meiji, just fifteen years old.\n\nTheir Charter Oath promised to seek knowledge worldwide to strengthen the emperor’s government. Some Japanese inventors were already doing just that. Back in 1855, a team in Saga had built its own working model train after studying books and a Russian model.\n\nImagine buying a steamship for your port. If its engine broke tomorrow, who on your crew would know how to fix it?",
              "claimIds": [
                "claim.wh128.story3"
              ],
              "sourceIds": [
                "source.wh128.ref2",
                "source.wh128.ref3",
                "source.wh128.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh128.story4",
          "heading": "A railway big enough to ride",
          "purpose": "See who controlled Japan’s first railway and what reform meant for families.",
          "modules": [
            {
              "id": "module.wh128.story4",
              "type": "prose",
              "body": "Who would run a full-sized railway? Meiji leaders rejected a plan that would have put Americans in charge. They hired a British engineer and bought British engines, but kept control of the line.\n\nIn 1872 Emperor Meiji rode from Tokyo to Yokohama. Eighteen years after the rooftop ride, this passenger sat inside.\n\nAs industries grew, the government set up a national school system to teach children new skills. Families also faced [[conscription]]. The government could order young men to leave home and serve in the military.",
              "claimIds": [
                "claim.wh128.story4"
              ],
              "sourceIds": [
                "source.wh128.ref3",
                "source.wh128.ref5"
              ]
            },
            {
              "id": "module.wh128.evidence",
              "type": "knowledge",
              "eyebrow": "Two labels for one engine",
              "title": "Two labels for one engine",
              "body": "A museum needs two labels for the model train. One reads “Showing off a skill.” The other reads “Making a skill our own.” Match one to Perry’s mission and one to the Meiji government. Which clue shows whether a promise became reality?",
              "items": [
                {
                  "label": "The demonstration, 1854",
                  "detail": "During talks over access to ports, Americans assembled and ran the miniature train for Japanese officials. Perry’s gifts also included a telescope and a telegraph."
                },
                {
                  "label": "The fifth promise, 1868",
                  "detail": "The last article of the Charter Oath called for a worldwide search for knowledge that could strengthen the emperor’s government."
                },
                {
                  "label": "A tunnel, 1880",
                  "detail": "On the line from Kyoto to Ōtsu, Japanese engineers built a railway tunnel through the hills without outside help."
                }
              ],
              "sourceIds": [
                "source.wh128.ref1",
                "source.wh128.ref2",
                "source.wh128.ref4",
                "source.wh128.ref5"
              ],
              "claimIds": [
                "claim.wh128.clue1",
                "claim.wh128.clue2",
                "claim.wh128.clue3",
                "claim.wh128.finding"
              ]
            },
            {
              "id": "module.wh128.finding",
              "type": "prose",
              "body": "Perry wanted the display of American skill to impress the officials deciding his request. Making a skill their own fits the Meiji leaders’ goal. British engineers had helped with Japan’s first line. The tunnel shows what Japanese engineers could later do independently. The oath alone could only tell us what the leaders hoped for.",
              "sourceIds": [
                "source.wh128.ref1",
                "source.wh128.ref2",
                "source.wh128.ref4",
                "source.wh128.ref5"
              ],
              "claimIds": [
                "claim.wh128.clue1",
                "claim.wh128.clue2",
                "claim.wh128.clue3",
                "claim.wh128.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh128.story5",
          "heading": "Pressure on another coast",
          "purpose": "Identify the choice Japan’s leaders made when they had gunboats of their own.",
          "modules": [
            {
              "id": "module.wh128.story5",
              "type": "prose",
              "body": "A stronger navy could defend Japan’s ports. In 1876 Japan’s leaders chose to send gunboats to another country’s shore. The ships accompanied a Japanese diplomat to Ganghwa Island, off Korea’s west coast.\n\nWith those guns nearby, Korean officials signed a treaty giving Japanese traders special rights in Korean ports. Korean traders got no matching rights in Japan.\n\nThink back to the warships beyond the little train. Japan’s leaders had learned more than how to run a steam engine. They had seen how a fleet could tip the balance in a negotiation.",
              "claimIds": [
                "claim.wh128.story5"
              ],
              "sourceIds": [
                "source.wh128.ref1",
                "source.wh128.ref3",
                "source.wh128.ref6"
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
            "source.wh128.ref3",
            "source.wh128.ref5"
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
        "claim.wh128.story5",
        "claim.wh128.clue1",
        "claim.wh128.clue2",
        "claim.wh128.clue3",
        "claim.wh128.finding"
      ],
      "sourceIds": [
        "source.wh128.ref1",
        "source.wh128.ref3",
        "source.wh128.ref4",
        "source.wh128.ref5",
        "source.wh128.ref2",
        "source.wh128.ref6"
      ],
      "mediaIds": [
        "media.wh128.hero"
      ],
      "promptIds": [
        "prompt.wh128.read",
        "prompt.wh128.apply"
      ],
      "heroMediaId": "media.wh128.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view of Perry’s model railway at Yokohama in 1854. A Japanese scroll and an American account both record the ride on the roof."
    }
  ],
  "claims": [
    {
      "id": "claim.wh128.story1",
      "statement": "In 1854 Japanese officials rode on the roof of a working model train that Commodore Matthew Perry brought to Yokohama.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref1",
        "source.wh128.ref3",
        "source.wh128.ref4",
        "source.wh128.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh128.story2",
      "statement": "The 1854 Treaty of Kanagawa gave American ships access to two Japanese ports for fuel and supplies.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref1",
        "source.wh128.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh128.story3",
      "statement": "In 1868 the new government pledged in the Charter Oath to seek knowledge worldwide to strengthen imperial rule.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref2",
        "source.wh128.ref3",
        "source.wh128.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh128.story4",
      "statement": "Japan’s government used British engineering help to open the Tokyo–Yokohama railway in 1872 while retaining control of the line.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref3",
        "source.wh128.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh128.story5",
      "statement": "In 1876 Japan backed negotiations with gunboats and obtained special trading rights in Korean ports under the Treaty of Ganghwa.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref1",
        "source.wh128.ref3",
        "source.wh128.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh128.clue1",
      "statement": "The demonstration, 1854 — During talks over access to ports, Americans assembled and ran the miniature train for Japanese officials. Perry’s gifts also included a telescope and a telegraph.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref1",
        "source.wh128.ref2",
        "source.wh128.ref4",
        "source.wh128.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh128.clue2",
      "statement": "The fifth promise, 1868 — The last article of the Charter Oath called for a worldwide search for knowledge that could strengthen the emperor’s government.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref1",
        "source.wh128.ref2",
        "source.wh128.ref4",
        "source.wh128.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh128.clue3",
      "statement": "A tunnel, 1880 — On the line from Kyoto to Ōtsu, Japanese engineers built a railway tunnel through the hills without outside help.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref1",
        "source.wh128.ref2",
        "source.wh128.ref4",
        "source.wh128.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh128.finding",
      "statement": "Perry wanted the display of American skill to impress the officials deciding his request. Making a skill their own fits the Meiji leaders’ goal. British engineers had helped with Japan’s first line. The tunnel shows what Japanese engineers could later do independently. The oath alone could only tell us what the leaders hoped for.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh128.ref1",
        "source.wh128.ref2",
        "source.wh128.ref4",
        "source.wh128.ref5"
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
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. U.S. Office of the Historian, paragraphs on Dutch and Chinese trade, coaling stations en route to China, Perry’s gifts and the Treaty of Kanagawa. The agreement of 1854 opened Shimoda and Hakodate for supplies and fuel. The commercial treaty followed in 1858.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh128.ref2",
      "title": "charter_oath_1868",
      "publisher": "Columbia University, Asia for Educators",
      "url": "https://afe.easia.columbia.edu/ps/japan/charter_oath_1868.pdf#page=1",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Columbia University, Asia for Educators, page 1, introduction and article 5. Fifteen-year-old emperor, samurai authors and the declared aim of seeking knowledge worldwide to bolster imperial rule.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh128.ref3",
      "title": "Key Points | Asia for Educators | Columbia University",
      "publisher": "Columbia University, Asia for Educators",
      "url": "https://afe.easia.columbia.edu/main_pop/kpct/kp_1750-1919.htm",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Columbia University, Asia for Educators, Japan and the West, Meiji Restoration, and Korea sections. Perry’s steamers, loss of trust in the shogunate, centralized education, industrial growth, military conscription and unequal privileges under the 1876 treaty. For 1854 port rights see the more precise distinction in source 1.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh128.ref4",
      "title": "Perry in Japan · The Miniature Train [Scroll 7]",
      "publisher": "The Miniature Train [Scroll 7]",
      "url": "https://library.brown.edu/cds/perry/scroll7_Forkin.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Brown University, Matt Forkin, opening paragraphs and comparison of a Japanese scroll with an American expedition account. The quarter-scale train operated at Yokohama, an official gripping the carriage roof, his clothing blowing and the purpose of a display of American technology."
    },
    {
      "id": "source.wh128.ref5",
      "title": "Express Train to Industrialization: Japan’s First Railway Line",
      "publisher": "Express Train to Industrialization: Japan’s First Railway Line",
      "url": "https://www.nippon.com/en/articles/-/12679",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Kawai Atsushi, “Model Trains” and “British Influences” on the circular track, the Saga model and the choice to keep control of the railway. “Rails Across the Water” records Meiji’s 1872 ride. “Private Expansion and Nationalization” describes the 1880 tunnel built by Japanese engineers."
    },
    {
      "id": "source.wh128.ref6",
      "title": "End of an Era: Transforming Language and Society in Japan, Korea, and Vietnam, c. 1870–1950",
      "publisher": "End of an Era: Transforming Language and Society in Japan, Korea, and Vietnam, c. 1870–1950",
      "url": "https://www.cambridge.org/core/journals/european-journal-of-sociology-archives-europeennes-de-sociologie/article/end-of-an-era-transforming-language-and-society-in-japan-korea-and-vietnam-c-18701950/F82649A33D5A3AF7C97BE21E7558C317",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. European Journal of Sociology, “Korea,” first two paragraphs. Naval force accompanying the Japanese diplomatic mission to Kanghwa Bay in 1876, trade in Korean ports and the comparison to Perry’s tactics."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh128.read",
      "lessonId": "lesson.japan.meiji-transformation",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did American steamships need places to stop in Japan?",
      "hint": "Look again at “Why the ships needed land”.",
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
  ],
  "cards": [
    {
      "id": "card.wh128.story",
      "title": "Perry’s miniature railway",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1853,
        "endYear": 1912,
        "display": "1853–1912 CE",
        "approximate": false
      },
      "place": "Japan, from Edo Bay to the Korean coast",
      "significance": "The journey from a demonstration track to a railway under Japanese control took eighteen years.",
      "revealTitle": "Perry’s miniature railway",
      "revealBody": "In 1854 Americans showed off a miniature locomotive on a loop of track. In 1872 the emperor rode a full-sized train from Tokyo to Yokohama. Japan’s leaders had found a way to use foreign expertise while keeping the power to decide how to run the railway.",
      "depictionLabel": "Reconstruction · Perry’s miniature railway",
      "facts": [
        "Perry’s train was built at quarter scale.",
        "An official held on to the roof as the train circled the track.",
        "A team in Saga tested its own model in 1855.",
        "Britain supplied the engines for the Tokyo–Yokohama line."
      ],
      "lessonIds": [
        "lesson.japan.meiji-transformation"
      ],
      "sourceIds": [
        "source.wh128.ref1",
        "source.wh128.ref3",
        "source.wh128.ref4",
        "source.wh128.ref5",
        "source.wh128.ref2",
        "source.wh128.ref6"
      ],
      "mediaId": "media.wh128.hero",
      "unlockLessonId": "lesson.japan.meiji-transformation",
      "recallPrompt": "What changed between the day an official rode on the roof at Yokohama and the day the emperor arrived there by train?"
    }
  ],
  "media": [
    {
      "id": "media.wh128.hero",
      "locator": mediaLocator('media.wh128.hero'),
      "alt": "A grinning official rides on the roof of a tiny train as onlookers lean in. Two dark paddle steamers lie offshore.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Perry’s miniature railway",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh128.ref1",
        "source.wh128.ref3",
        "source.wh128.ref4",
        "source.wh128.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/japan-meiji-transformation.md#image-lifecycle"
    }
  ]
};
