import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh170Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.environment.modern-environmentalism",
      "status": "draft",
      "legacyAliases": [],
      "title": "Modern Environmentalism and Climate Evidence",
      "masthead": "c. 1950–1992 CE",
      "place": "Hawaii and North Carolina",
      "chronology": {
        "startYear": 1950,
        "endYear": 1992,
        "display": "c. 1950–1992 CE",
        "approximate": true
      },
      "significance": "How do you spot a lasting change in a line that keeps going up and down?",
      "learningOutcome": "Long records can reveal an environmental change. People living with pollution also ask who gets to decide where the risks fall.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh170.story1",
          "heading": "A falling line in Hawaii",
          "purpose": "Use a break in the first year of measurements to ask why the readings changed direction.",
          "modules": [
            {
              "id": "module.wh170.story1",
              "type": "prose",
              "body": "In March 1958, Weather Bureau staff high on Mauna Loa, a volcano in Hawaii, began measuring how much carbon dioxide was in the air. They sent the readings to chemist Charles Keeling in California.\n\nThe numbers rose through May. Then power failures left a gap in the record. When measurements resumed in July, the readings were lower. By November they were lower still. Keeling worried he might never find a pattern.",
              "claimIds": [
                "claim.wh170.story1"
              ],
              "sourceIds": [
                "source.wh170.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh170.story2",
          "heading": "Where the gas went",
          "purpose": "Explain how leaves far from the observatory could affect its readings.",
          "modules": [
            {
              "id": "module.wh170.story2",
              "type": "prose",
              "body": "Over the winter, the numbers climbed again. By the time Keeling had a year of readings, he could see the seasons in them.\n\nThink of a tree putting out leaves. Each leaf takes carbon dioxide from the air and uses sunlight to make sugar. Across the Northern Hemisphere, so many plants grow at once that by summer the gas level drops even at this remote station.\n\nIn autumn, leaves fall. Tiny organisms in the soil keep releasing carbon dioxide as they break down dead leaves. With fewer leaves taking it in, the gas builds up again.",
              "claimIds": [
                "claim.wh170.story2"
              ],
              "sourceIds": [
                "source.wh170.ref1",
                "source.wh170.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh170.story3",
          "heading": "One spring against another",
          "purpose": "Show how to separate a long rise from annual swings in a greenhouse gas.",
          "modules": [
            {
              "id": "module.wh170.story3",
              "type": "prose",
              "body": "What if you compared May with May? That would catch the plants at roughly the same stage each year.\n\nOver the decades, the spring peaks climbed higher. So did the autumn lows. Scientists could also subtract the usual seasonal swing from each month’s reading. The smoother line still climbed.\n\nThe graph of Mauna Loa’s readings became known as the Keeling Curve. Carbon dioxide traps heat, so the climb mattered for Earth’s climate. Keeling’s team compared the rise with estimates of how much carbon dioxide people released by burning fossil fuels. In 1973 they reported that roughly half stayed in the air.",
              "claimIds": [
                "claim.wh170.story3"
              ],
              "sourceIds": [
                "source.wh170.ref1",
                "source.wh170.ref2",
                "source.wh170.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh170.story4",
          "heading": "A different environmental question",
          "purpose": "Follow the route of a roadside cleanup to identify the community facing the new risk.",
          "modules": [
            {
              "id": "module.wh170.story4",
              "type": "prose",
              "body": "A falling line could give the wrong impression if you stopped watching in summer. A clean roadside could fool you, too, if you stopped watching when the trucks drove away.\n\nIn 1978, a trucking company illegally dumped liquid containing toxic chemicals called PCBs along roads in 14 North Carolina counties. The state chose one place to bury the polluted soil. It bought farmland in Afton, a small, mostly Black community in Warren County.\n\nLand there was cheap. What else should have counted?",
              "claimIds": [
                "claim.wh170.story4"
              ],
              "sourceIds": [
                "source.wh170.ref3",
                "source.wh170.ref6"
              ]
            },
            {
              "id": "module.wh170.evidence",
              "type": "knowledge",
              "eyebrow": "Could one summer erase thirty years?",
              "title": "Could one summer erase thirty years?",
              "body": "Test two claims. First, the summer drop in 1990 wiped out thirty years of rising carbon dioxide. Second, Afton residents agreed to take the waste. Which claim can you rule out with these records? What else would you need to check the other?",
              "items": [
                {
                  "label": "Mauna Loa · Monthly averages",
                  "detail": "In May 1960, about 320 of every million molecules of dry air were carbon dioxide. In May 1990 the count was 357 per million. By September it had fallen to 351."
                },
                {
                  "label": "Mauna Loa · Seasonal swing removed",
                  "detail": "Adjust those same readings for the usual ups and downs of the seasons. In the same order, the figures are about 317, 354 and 355 per million."
                },
                {
                  "label": "Warren County · Site history",
                  "detail": "In December 1978, North Carolina bought farmland from one Afton landowner for the landfill."
                }
              ],
              "sourceIds": [
                "source.wh170.ref2",
                "source.wh170.ref4",
                "source.wh170.ref6"
              ],
              "claimIds": [
                "claim.wh170.clue1",
                "claim.wh170.clue2",
                "claim.wh170.clue3",
                "claim.wh170.finding"
              ]
            },
            {
              "id": "module.wh170.finding",
              "type": "prose",
              "body": "The summer drop left the September reading 31 parts per million above the spring reading thirty years earlier. Even after seasonal adjustment the long rise stands out. One landowner could sell a farm without speaking for the neighborhood. To find out what neighbors thought, look for their actions and what they said at hearings.",
              "sourceIds": [
                "source.wh170.ref2",
                "source.wh170.ref4",
                "source.wh170.ref6"
              ],
              "claimIds": [
                "claim.wh170.clue1",
                "claim.wh170.clue2",
                "claim.wh170.clue3",
                "claim.wh170.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh170.story5",
          "heading": "Who bears the risk",
          "purpose": "Connect residents’ actions to the demand for a fair say in environmental decisions.",
          "modules": [
            {
              "id": "module.wh170.story5",
              "type": "prose",
              "body": "Most people in Warren County drew drinking water from wells. Near the landfill, groundwater lay only about ten feet below the surface. What if the chemicals leaked?\n\nResidents and their allies went to hearings and called for other ways to treat the waste. In September 1982, when trucks carrying the soil arrived, some protesters lay down in the road to block them. Police made more than 500 arrests.\n\nThe trucks got through. The protests helped spread the demand for [[environmental justice]] across the country. Why should poor Black communities bear so much risk? Everyone deserved protection from pollution and a real say in where the waste went.",
              "claimIds": [
                "claim.wh170.story5"
              ],
              "sourceIds": [
                "source.wh170.ref3",
                "source.wh170.ref6",
                "source.wh170.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh170.think",
          "heading": "Your turn",
          "purpose": "Ask where the waste will go and whether the people who live there had a say in that decision.",
          "modules": [
            {
              "id": "module.wh170.think1",
              "type": "prompt",
              "promptId": "prompt.wh170.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh170.think2",
              "type": "prompt",
              "promptId": "prompt.wh170.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh170.word1",
          "label": "environmental justice",
          "kind": "word",
          "primarySectionId": "section.wh170.story5",
          "definition": "The idea that all communities deserve protection from environmental harm and a say in decisions that affect them.",
          "gloss": "fairness in environmental decisions",
          "featured": true,
          "claimIds": [
            "claim.wh170.story5"
          ],
          "sourceIds": [
            "source.wh170.ref3",
            "source.wh170.ref6",
            "source.wh170.ref7"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh170.story1",
        "section.wh170.story2",
        "section.wh170.story3",
        "section.wh170.story4",
        "section.wh170.story5",
        "section.wh170.think"
      ],
      "claimIds": [
        "claim.wh170.story1",
        "claim.wh170.story2",
        "claim.wh170.story3",
        "claim.wh170.story4",
        "claim.wh170.story5",
        "claim.wh170.clue1",
        "claim.wh170.clue2",
        "claim.wh170.clue3",
        "claim.wh170.finding"
      ],
      "sourceIds": [
        "source.wh170.ref1",
        "source.wh170.ref5",
        "source.wh170.ref2",
        "source.wh170.ref4",
        "source.wh170.ref3",
        "source.wh170.ref6",
        "source.wh170.ref7"
      ],
      "mediaIds": [
        "media.wh170.hero"
      ],
      "promptIds": [
        "prompt.wh170.read",
        "prompt.wh170.apply"
      ],
      "heroMediaId": "media.wh170.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view inside Mauna Loa Observatory in 1958. Weather Bureau staff in Hawaii sent the readings to Charles Keeling in California."
    }
  ],
  "claims": [
    {
      "id": "claim.wh170.story1",
      "statement": "Power failures interrupted the Mauna Loa carbon dioxide record between May and July 1958.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh170.story2",
      "statement": "Plant growth across the Northern Hemisphere drives a seasonal drop in carbon dioxide measured at Mauna Loa.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref1",
        "source.wh170.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh170.story3",
      "statement": "Over decades, Mauna Loa carbon dioxide readings rose even when scientists accounted for the seasonal cycle.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref1",
        "source.wh170.ref2",
        "source.wh170.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh170.story4",
      "statement": "North Carolina chose farmland in Afton, Warren County, for a landfill to receive soil contaminated by illegal roadside dumping.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref3",
        "source.wh170.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh170.story5",
      "statement": "The 1982 Warren County protests helped spread the environmental justice movement across the United States.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref3",
        "source.wh170.ref6",
        "source.wh170.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh170.clue1",
      "statement": "Mauna Loa · Monthly averages — In May 1960, about 320 of every million molecules of dry air were carbon dioxide. In May 1990 the count was 357 per million. By September it had fallen to 351.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref2",
        "source.wh170.ref4",
        "source.wh170.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh170.clue2",
      "statement": "Mauna Loa · Seasonal swing removed — Adjust those same readings for the usual ups and downs of the seasons. In the same order, the figures are about 317, 354 and 355 per million.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref2",
        "source.wh170.ref4",
        "source.wh170.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh170.clue3",
      "statement": "Warren County · Site history — In December 1978, North Carolina bought farmland from one Afton landowner for the landfill.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref2",
        "source.wh170.ref4",
        "source.wh170.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh170.finding",
      "statement": "The summer drop left the September reading 31 parts per million above the spring reading thirty years earlier. Even after seasonal adjustment the long rise stands out. One landowner could sell a farm without speaking for the neighborhood. To find out what neighbors thought, look for their actions and what they said at hearings.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref2",
        "source.wh170.ref4",
        "source.wh170.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh170.ref1",
      "title": "Keeling Curve",
      "publisher": "acs.org",
      "url": "https://www.acs.org/education/whatischemistry/landmarks/keeling-curve.html",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. “Establishing the Keeling Record at Mauna Loa” describes the Weather Bureau staff, interrupted 1958 measurements, Keeling’s concern, the cycle seen in 1959 and the original plan to wait a decade. “Carbon dioxide airborne fraction” gives the 1973 estimate of roughly half and explains the climate connection.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh170.ref2",
      "title": "Environment: understanding atmospheric and ocean flows: 3.7 The Keeling Curve | OpenLearn - Open University",
      "publisher": "open.edu",
      "url": "https://www.open.edu/openlearn/mod/oucontent/view.php?id=82636&section=3.7",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Section 3.7, Figure 17 and its description show a long rise after removing seasonal fluctuations from the monthly Mauna Loa series.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh170.ref3",
      "title": "Considering Environmental Justice in Greenway Planning: Background Reading",
      "publisher": "epa.gov",
      "url": "https://www.epa.gov/system/files/documents/2022-01/ejgreenwaycasestudy_background_0.pdf#page=4",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Pages 1.2 and 1.4, Environmental Justice and Image 2, describe fair participation, the Warren County landfill choice, objections to racial inequality, protests and national impact.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh170.ref4",
      "title": "NOAA Global Monitoring Laboratory, Mauna Loa monthly mean carbon dioxide",
      "publisher": "NOAA Global Monitoring Laboratory, Mauna Loa monthly mean carbon dioxide",
      "url": "https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.txt",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Monthly average and de-seasonalized columns for May 1960 (320.03, 317.19), May 1990 (357.38, 354.23) and September 1990 (351.38, 354.69), in parts per million. Figures rounded to whole units. The file credits C. David Keeling of Scripps for the early data."
    },
    {
      "id": "source.wh170.ref5",
      "title": "NOAA Mauna Loa Observatory, Scripps Carbon Dioxide Measurements",
      "publisher": "NOAA Mauna Loa Observatory, Scripps Carbon Dioxide Measurements",
      "url": "https://gml.noaa.gov/obop/mlo/programs/coop/scripps/co2/co2.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. “How does this program fit into the big picture?” explains daylight uptake by leaves and the continuing release of carbon dioxide by soil microbes when many leaves fall."
    },
    {
      "id": "source.wh170.ref6",
      "title": "North Carolina Department of Natural and Cultural Resources, PCB Protests (E-121)",
      "publisher": "North Carolina Department of Natural and Cultural Resources, PCB Protests (E-121)",
      "url": "https://www.dncr.nc.gov/blog/2023/12/13/pcb-protests-e-121",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Historical marker essay, paragraphs 1–6, covers the 1978 dumping in 14 counties, the Afton farmland purchase, shallow groundwater, wells, local organizing, treatment alternatives, September 1982 truck protests and national attention."
    },
    {
      "id": "source.wh170.ref7",
      "title": "UNC Exchange Project, Real People — Real Stories, Seeking Environmental Justice",
      "publisher": "UNC Exchange Project, Real People — Real Stories, Seeking Environmental Justice",
      "url": "https://exchangeproject.unc.edu/wp-content/uploads/sites/18406/2018/08/Real-People-Afton-summary-07-0320.pdf#page=3",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Pages 1–3 identify Afton, the community organization founded in 1979 and the 1982 truck blockade. Page 3 gives six weeks of protests, 523 arrests including young and older participants, and the governor’s promise of treatment."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh170.read",
      "lessonId": "lesson.environment.modern-environmentalism",
      "kind": "supported-selection",
      "required": true,
      "question": "Which readings would help you spot a rise lasting many years?",
      "hint": "Look again at “Where the gas went”.",
      "explanation": "Comparing the same month each year helps keep the seasonal swing from hiding a long rise.",
      "options": [
        {
          "label": "Readings taken each week during one summer.",
          "feedback": "Look again at “Where the gas went”. What happens to the readings as leaves grow? Read on to see how Keeling compared years.",
          "id": "option.wh170.choice2"
        },
        {
          "label": "Readings taken at sunrise and sunset today.",
          "feedback": "Look again at “Where the gas went”. What happens to the readings as leaves grow? Read on to see how Keeling compared years.",
          "id": "option.wh170.choice3"
        },
        {
          "label": "Readings taken each May for thirty years.",
          "feedback": "Comparing the same month each year helps keep the seasonal swing from hiding a long rise.",
          "id": "option.wh170.choice1"
        }
      ],
      "bestOptionId": "option.wh170.choice1"
    },
    {
      "id": "prompt.wh170.apply",
      "lessonId": "lesson.environment.modern-environmentalism",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A town cleans up a polluted street by moving the waste. What would you ask before calling the plan fair?",
      "hint": "Look again at “Who bears the risk”. Think about the neighbors at the other end of the trip.",
      "explanation": "Ask where the waste will go and whether the people who live there had a say in that decision."
    }
  ],
  "cards": [
    {
      "id": "card.wh170.story",
      "title": "The Warren County protests",
      "category": "event",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1950,
        "endYear": 1992,
        "display": "c. 1950–1992 CE",
        "approximate": true
      },
      "place": "Hawaii and North Carolina",
      "significance": "A fight over one landfill brought national attention to who gets a say in where hazardous waste goes.",
      "revealTitle": "The Warren County protests",
      "revealBody": "People in Afton and their allies kept protesting as the trucks arrived. Their campaign helped other communities organize and pushed government agencies to examine how they chose places for hazardous waste.",
      "depictionLabel": "Reconstruction · The Warren County protests",
      "facts": [
        "Residents formed Warren County Citizens Concerned About PCBs in 1979.",
        "Protesters met the first truckload of soil in September 1982.",
        "Over six weeks, police made 523 arrests. Those arrested included young people and senior citizens.",
        "After the last loads arrived, North Carolina’s governor promised to treat the waste when the technology became available."
      ],
      "lessonIds": [
        "lesson.environment.modern-environmentalism"
      ],
      "sourceIds": [
        "source.wh170.ref1",
        "source.wh170.ref5",
        "source.wh170.ref2",
        "source.wh170.ref4",
        "source.wh170.ref3",
        "source.wh170.ref6",
        "source.wh170.ref7"
      ],
      "mediaId": "media.wh170.hero",
      "unlockLessonId": "lesson.environment.modern-environmentalism",
      "recallPrompt": "If the trucks got through, what did the people who blocked the road change?"
    }
  ],
  "media": [
    {
      "id": "media.wh170.hero",
      "locator": mediaLocator('media.wh170.hero'),
      "alt": "A scientist in a rust-red jacket studies a paper chart beside a recorder. Through the doorway, dark lava slopes meet a bank of clouds.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Warren County protests",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh170.ref1"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/environment-modern-environmentalism.md#image-lifecycle"
    }
  ]
};
