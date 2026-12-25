import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh178Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.climate.climate-crisis-and-global-response",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Climate Crisis and Global Response",
      "masthead": "1988–2025 CE",
      "place": "Global climate and the Paris Agreement",
      "chronology": {
        "startYear": 1988,
        "endYear": 2025,
        "display": "1988–2025 CE",
        "approximate": false
      },
      "significance": "Could the Sun and volcanoes explain the warming on their own?",
      "learningOutcome": "Human greenhouse gas emissions drove recent global warming. Who suffers most also depends on exposure and resources, and governments can act on both causes and harm.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh178.story1",
          "heading": "Two versions of Earth",
          "purpose": "Ask how to test what would have happened without human emissions.",
          "modules": [
            {
              "id": "module.wh178.story1",
              "type": "prose",
              "body": "Imagine checking a weather station beside a dry maize field in Kenya. A farmer has a question no thermometer can answer. How much cooler would Earth be today if people had never burned coal, oil or gas?\n\nIn 1988, two United Nations bodies set up the Intergovernmental Panel on Climate Change, or IPCC, to review the science for governments. Climate scientists had just one Earth to study. They needed a way to try out another history.",
              "claimIds": [
                "claim.wh178.story1"
              ],
              "sourceIds": [
                "source.wh178.ref1",
                "source.wh178.ref4",
                "source.wh178.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh178.story2",
          "heading": "Testing a world without us",
          "purpose": "See how a real eruption helps explain part of the temperature record.",
          "modules": [
            {
              "id": "module.wh178.story2",
              "type": "prose",
              "body": "In 1991, Mount Pinatubo erupted in the Philippines. High in the air, gas from the volcano helped form tiny droplets that blocked some sunlight. For a while, that one eruption cooled the planet.\n\nScientists used computer models to replay Earth’s climate from 1850 to 2019. In one set of runs they let volcanoes erupt, the Sun’s energy vary and ocean currents shift. Temperatures went up and down. But the models missed much of the long rise that thermometers recorded.",
              "claimIds": [
                "claim.wh178.story2"
              ],
              "sourceIds": [
                "source.wh178.ref1",
                "source.wh178.ref5",
                "source.wh178.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh178.story3",
          "heading": "Adding human activity",
          "purpose": "Compare the results when human influences enter the same test.",
          "modules": [
            {
              "id": "module.wh178.story3",
              "type": "prose",
              "body": "Now keep the volcanoes and the changing sunlight. Add the effects of human activity.\n\nBurning coal, oil and gas releases carbon dioxide. This gas slows the escape of heat to space. Some of the tiny particles people put into the air have a cooling effect, much like the droplets from Pinatubo.\n\nWith both effects included, the models came much closer to the measured rise. The warming from greenhouse gases outweighed the cooling. Human activity drove the long climb.",
              "claimIds": [
                "claim.wh178.story3"
              ],
              "sourceIds": [
                "source.wh178.ref1",
                "source.wh178.ref2",
                "source.wh178.ref5",
                "source.wh178.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh178.story4",
          "heading": "Two towns in a drought",
          "purpose": "Trace different harvests back to the water available to each farmer.",
          "modules": [
            {
              "id": "module.wh178.story4",
              "type": "prose",
              "body": "Back at the maize field, the farmer has a more urgent question. Which rows will still get water if the stream dries up?\n\nImagine two nearby towns where the rains fail for six weeks. In one, farmers filled tanks during the wet season. They can keep some rows alive. In the other, families couldn’t afford tanks. Once the stream runs dry, they could lose the whole crop.\n\nThe same weather can cost one family far more. Figuring out how much warming contributed to this particular drought would take a separate study.",
              "claimIds": [
                "claim.wh178.story4"
              ],
              "sourceIds": [
                "source.wh178.ref1",
                "source.wh178.ref2",
                "source.wh178.ref7"
              ]
            },
            {
              "id": "module.wh178.evidence",
              "type": "knowledge",
              "eyebrow": "Which estimate fits the warming?",
              "title": "Which estimate fits the warming?",
              "body": "Imagine two labels have fallen off a climate display. One says “Sun and volcanoes” and the other says “human activity.” Match them to A and B. Then decide which project tackles the bigger source of warming and which protects the harvest.",
              "items": [
                {
                  "label": "The change to explain",
                  "detail": "Earth’s surface averaged about 1.1°C warmer in 2010–2019 than in 1850–1900."
                },
                {
                  "label": "Estimate A",
                  "detail": "This influence likely caused somewhere between 0.1°C of cooling and 0.1°C of warming."
                },
                {
                  "label": "Estimate B",
                  "detail": "This influence likely caused between 0.8°C and 1.3°C of warming."
                },
                {
                  "label": "Two proposals",
                  "detail": "One team would replace coal power with solar power. Another would collect wet-season rain in tanks and pipe it to the maize fields."
                }
              ],
              "sourceIds": [
                "source.wh178.ref1",
                "source.wh178.ref2",
                "source.wh178.ref7",
                "source.wh178.ref8"
              ],
              "claimIds": [
                "claim.wh178.clue1",
                "claim.wh178.clue2",
                "claim.wh178.clue3",
                "claim.wh178.clue4",
                "claim.wh178.finding"
              ]
            },
            {
              "id": "module.wh178.finding",
              "type": "prose",
              "body": "A belongs to the Sun and volcanoes. Even the warm end of A falls about a full degree short. B belongs to human activity. Its range includes the observed 1.1°C rise. Solar power cuts emissions from burning coal. The pipes deliver water to roots when the stream runs dry, even if global temperatures keep rising.",
              "sourceIds": [
                "source.wh178.ref1",
                "source.wh178.ref2",
                "source.wh178.ref7",
                "source.wh178.ref8"
              ],
              "claimIds": [
                "claim.wh178.clue1",
                "claim.wh178.clue2",
                "claim.wh178.clue3",
                "claim.wh178.clue4",
                "claim.wh178.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh178.story5",
          "heading": "Two kinds of action",
          "purpose": "Distinguish protecting a harvest from reducing emissions and check what a national promise establishes.",
          "modules": [
            {
              "id": "module.wh178.story5",
              "type": "prose",
              "body": "In December 2015, governments meeting in Paris adopted an agreement that took on both problems. Countries agreed to submit climate plans every five years, each aiming higher than the last.\n\nReplacing coal power with solar power cuts emissions of carbon dioxide. Helping farmers store rainwater reduces the harm a drought can do. Preparing for a changing climate this way is called [[adaptation]].\n\nA plan is a promise. To check what happened, you could ask how much coal the power plant actually burned and who had water when the stream ran dry.",
              "claimIds": [
                "claim.wh178.story5"
              ],
              "sourceIds": [
                "source.wh178.ref2",
                "source.wh178.ref3",
                "source.wh178.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh178.think",
          "heading": "Your turn",
          "purpose": "A tank filled before the drought could supply crops during it. Replacing the plant helps limit future warming.",
          "modules": [
            {
              "id": "module.wh178.think1",
              "type": "prompt",
              "promptId": "prompt.wh178.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh178.think2",
              "type": "prompt",
              "promptId": "prompt.wh178.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh178.word1",
          "label": "adaptation",
          "kind": "word",
          "primarySectionId": "section.wh178.story5",
          "definition": "Changing how people live or work to reduce harm from climate change, such as storing water for dry periods.",
          "gloss": "preparing for a changing climate",
          "featured": true,
          "claimIds": [
            "claim.wh178.story5"
          ],
          "sourceIds": [
            "source.wh178.ref2",
            "source.wh178.ref3",
            "source.wh178.ref7"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh178.story1",
        "section.wh178.story2",
        "section.wh178.story3",
        "section.wh178.story4",
        "section.wh178.story5",
        "section.wh178.think"
      ],
      "claimIds": [
        "claim.wh178.story1",
        "claim.wh178.story2",
        "claim.wh178.story3",
        "claim.wh178.story4",
        "claim.wh178.story5",
        "claim.wh178.clue1",
        "claim.wh178.clue2",
        "claim.wh178.clue3",
        "claim.wh178.clue4",
        "claim.wh178.finding"
      ],
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref4",
        "source.wh178.ref5",
        "source.wh178.ref6",
        "source.wh178.ref2",
        "source.wh178.ref7",
        "source.wh178.ref3",
        "source.wh178.ref8"
      ],
      "mediaIds": [
        "media.wh178.hero"
      ],
      "promptIds": [
        "prompt.wh178.read",
        "prompt.wh178.apply"
      ],
      "heroMediaId": "media.wh178.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined field station in the foothills of Mount Kenya in the 2010s. The tank beside the shed could hold rainwater for a dry spell."
    }
  ],
  "claims": [
    {
      "id": "claim.wh178.story1",
      "statement": "In 1988 two United Nations bodies created the Intergovernmental Panel on Climate Change to assess climate research for governments.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref4",
        "source.wh178.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.story2",
      "statement": "Simulations including only natural processes failed to reproduce the observed global warming from 1850 to 2019.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref5",
        "source.wh178.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.story3",
      "statement": "Models that included human influences alongside natural processes reproduced the observed long-term warming.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref2",
        "source.wh178.ref5",
        "source.wh178.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.story4",
      "statement": "Access to stored water for irrigation can reduce the risk that drought poses to crops.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref2",
        "source.wh178.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.story5",
      "statement": "The 2015 Paris Agreement set a five-year cycle for countries to submit national climate plans.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref2",
        "source.wh178.ref3",
        "source.wh178.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.clue1",
      "statement": "The change to explain — Earth’s surface averaged about 1.1°C warmer in 2010–2019 than in 1850–1900.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref2",
        "source.wh178.ref7",
        "source.wh178.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.clue2",
      "statement": "Estimate A — This influence likely caused somewhere between 0.1°C of cooling and 0.1°C of warming.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref2",
        "source.wh178.ref7",
        "source.wh178.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.clue3",
      "statement": "Estimate B — This influence likely caused between 0.8°C and 1.3°C of warming.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref2",
        "source.wh178.ref7",
        "source.wh178.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.clue4",
      "statement": "Two proposals — One team would replace coal power with solar power. Another would collect wet-season rain in tanks and pipe it to the maize fields.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref2",
        "source.wh178.ref7",
        "source.wh178.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.finding",
      "statement": "A belongs to the Sun and volcanoes. Even the warm end of A falls about a full degree short. B belongs to human activity. Its range includes the observed 1.1°C rise. Solar power cuts emissions from burning coal. The pipes deliver water to roots when the stream runs dry, even if global temperatures keep rising.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref2",
        "source.wh178.ref7",
        "source.wh178.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh178.ref1",
      "title": "NCA5 Chapter 3: Earth Systems Processes handout",
      "publisher": "toolkit.climate.gov",
      "url": "https://toolkit.climate.gov/sites/default/files/2025-07/NCA5_Ch3_Earth-Systems_Handout.pdf#page=1",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Handout, pp. 1–2, key messages 3.1, 3.3 and 3.5. Fossil fuel emissions drove industrial-era warming. Multiple model runs distinguish human influences from natural variability. Individual extremes require separate attribution work.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh178.ref2",
      "title": "AR6 Synthesis Report · Summary for Policymakers",
      "publisher": "ipcc.ch",
      "url": "https://www.ipcc.ch/site/assets/uploads/2023/03/Doc4_Approved_AR6_SYR_SPM.pdf#page=6",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. A.1.2 gives likely human and solar plus volcanic contributions for 2010–2019 relative to 1850–1900. A.2.2–A.2.4 and A.3.5 cover unequal food and water impacts and financial limits facing small farmers. A.4.2 identifies solar power as a mitigation option.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh178.ref3",
      "title": "The Paris Agreement | UNFCCC",
      "publisher": "unfccc.int",
      "url": "https://unfccc.int/process-and-meetings/the-paris-agreement",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. UNFCCC introduction, How does the Paris Agreement work?, Finance and How are we tracking progress? Adoption date and place, temperature goals, five-year national plans, adaptation, financial support and separate reporting of progress.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh178.ref4",
      "title": "What is the IPCC?",
      "publisher": "What is the IPCC?",
      "url": "https://www.ipcc.ch/site/assets/uploads/2024/04/IPCCFactSheet_WhatisIPCC.pdf#page=1",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening paragraph identifies the World Meteorological Organization and United Nations Environment Programme as founders in 1988 and explains the assessment mandate."
    },
    {
      "id": "source.wh178.ref5",
      "title": "How Do We Know Humans Are Responsible for Climate Change?",
      "publisher": "How Do We Know Humans Are Responsible for Climate Change?",
      "url": "https://www.ipcc.ch/report/ar6/wg1/downloads/faqs/IPCC_AR6_WGI_FAQ_Chapter_03.pdf#page=3",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. IPCC Working Group I, FAQ 3.1, text and Figure 1. Compares 1850–2019 observations with simulations including natural processes alone, greenhouse gases, other human influences including cooling aerosols, and all influences together."
    },
    {
      "id": "source.wh178.ref6",
      "title": "Do volcanoes affect weather?",
      "publisher": "Do volcanoes affect weather?",
      "url": "https://www.usgs.gov/faqs/do-volcanoes-affect-weather",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. USGS opening two paragraphs describe the 1991 Philippine eruption of Mount Pinatubo, sulfate droplets formed from sulfur dioxide and water, loss of sunlight and temporary cooling."
    },
    {
      "id": "source.wh178.ref7",
      "title": "Climate Change 2022 — Impacts, Adaptation and Vulnerability, Summary for Policymakers",
      "publisher": "Climate Change 2022 — Impacts, Adaptation and Vulnerability, Summary for Policymakers",
      "url": "https://www.ipcc.ch/report/ar6/wg2/downloads/report/IPCC_AR6_WGII_SummaryForPolicymakers.pdf#page=21",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. IPCC Working Group II, C.2.1. Farm water storage and irrigation can reduce vulnerability to drought. Their effectiveness depends on water availability and management."
    },
    {
      "id": "source.wh178.ref8",
      "title": "Climate Change 2021 — The Physical Science Basis, Summary for Policymakers",
      "publisher": "Climate Change 2021 — The Physical Science Basis, Summary for Policymakers",
      "url": "https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf#page=7",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Figure SPM.2, panels a and b, compares observed warming of about 1.06°C between 1850–1900 and 2010–2019 with assessed contributions. The activity rounds the observed value to one decimal place."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh178.read",
      "lessonId": "lesson.climate.climate-crisis-and-global-response",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did scientists include human activity in their tests?",
      "hint": "Look again at “Testing a world without us”.",
      "explanation": "Sunlight and volcanoes alone failed to account for the long temperature rise. Adding human activity brought the results closer.",
      "options": [
        {
          "label": "Natural changes alone fell short of the measured warming.",
          "feedback": "Sunlight and volcanoes alone failed to account for the long temperature rise. Adding human activity brought the results closer.",
          "id": "option.wh178.choice1"
        },
        {
          "label": "Every town had lost exactly the same amount of rain.",
          "feedback": "Look again at “Testing a world without us”. Compare the first set of tests with the thermometer record.",
          "id": "option.wh178.choice2"
        },
        {
          "label": "The first models had left out changes in sunlight.",
          "feedback": "Look again at “Testing a world without us”. Compare the first set of tests with the thermometer record.",
          "id": "option.wh178.choice3"
        }
      ],
      "bestOptionId": "option.wh178.choice1"
    },
    {
      "id": "prompt.wh178.apply",
      "lessonId": "lesson.climate.climate-crisis-and-global-response",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A town can build a water tank or replace a coal plant. Which project would help keep crops alive during the next dry spell, and why?",
      "hint": "Look again at “Two towns in a drought”. What did the better prepared town have when the stream dried up?",
      "explanation": "A tank filled before the drought could supply crops during it. Replacing the plant helps limit future warming."
    }
  ],
  "cards": [
    {
      "id": "card.wh178.story",
      "title": "The Paris Agreement",
      "category": "event",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1988,
        "endYear": 2025,
        "display": "1988–2025 CE",
        "approximate": false
      },
      "place": "Global climate and the Paris Agreement",
      "significance": "Governments agreed to revisit their climate plans together while each country decided what it would do.",
      "revealTitle": "The Paris Agreement",
      "revealBody": "Look for how much coal the plants burned and how much carbon dioxide they released. A new solar farm could supply extra electricity while the old coal plant keeps running. Reports on actual emissions let people check progress against a promise.",
      "depictionLabel": "Reconstruction · The Paris Agreement",
      "facts": [
        "Governments adopted the agreement in Paris on 12 December 2015.",
        "They aimed to keep warming well below 2°C above preindustrial levels and to work toward a 1.5°C limit.",
        "Countries submit plans every five years, with each plan expected to aim higher.",
        "The agreement calls on developed countries to lead in funding both emissions cuts and protection from climate impacts."
      ],
      "lessonIds": [
        "lesson.climate.climate-crisis-and-global-response"
      ],
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref4",
        "source.wh178.ref5",
        "source.wh178.ref6",
        "source.wh178.ref2",
        "source.wh178.ref7",
        "source.wh178.ref3",
        "source.wh178.ref8"
      ],
      "mediaId": "media.wh178.hero",
      "unlockLessonId": "lesson.climate.climate-crisis-and-global-response",
      "recallPrompt": "A country promises to replace coal power with solar power. What would you check five years later to see whether the change worked?"
    }
  ],
  "media": [
    {
      "id": "media.wh178.hero",
      "locator": mediaLocator('media.wh178.hero'),
      "alt": "One technician leans toward a weather instrument while another holds a notebook among dry maize stalks. A black water tank stands beside a shed, with farmed hills beyond.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Paris Agreement",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref4",
        "source.wh178.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/climate-climate-crisis-and-global-response.md#image-lifecycle"
    }
  ]
};
