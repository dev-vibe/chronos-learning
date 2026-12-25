import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh121Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.health.vaccination-and-public-health",
      "status": "draft",
      "legacyAliases": [],
      "title": "Vaccination and Public Health",
      "masthead": "c. 1796–1900 CE",
      "place": "Gloucestershire and Sunderland in England",
      "chronology": {
        "startYear": 1796,
        "endYear": 1900,
        "display": "c. 1796–1900 CE",
        "approximate": true
      },
      "significance": "What would convince a family to trust a new way of stopping disease?",
      "learningOutcome": "Vaccination relied on evidence that one infection could protect against another. Clean water required whole towns to agree on how to pay for shared pipes and drains.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh121.story1",
          "heading": "A boy named James",
          "purpose": "Introduce the child who carried the risk of an experiment inspired by dairy workers.",
          "modules": [
            {
              "id": "module.wh121.story1",
              "type": "prose",
              "body": "In May 1796, a milkmaid named Sarah Nelmes had a sore on her hand. She had caught cowpox from a cow called Blossom. Around Berkeley in Gloucestershire, England, people had noticed something curious. Dairy workers who caught cowpox seemed to escape smallpox.\n\nDr Edward Jenner wanted to find out whether one illness could protect people against the other. He chose eight-year-old James Phipps for the test. We know what Jenner wanted to learn. How much say did James have? The accounts leave that unclear.",
              "claimIds": [
                "claim.wh121.story1"
              ],
              "sourceIds": [
                "source.wh121.ref1",
                "source.wh121.ref5",
                "source.wh121.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh121.story2",
          "heading": "An older way to seek protection",
          "purpose": "Explain the difficult choice families faced before vaccination.",
          "modules": [
            {
              "id": "module.wh121.story2",
              "type": "prose",
              "body": "Smallpox killed about three in every ten people who caught it. Survivors often carried scars for life.\n\nLong before James was born, people in India and West Africa knew a way to improve those odds. They deliberately exposed people to smallpox in the hope of protecting them against future outbreaks. The illness was usually milder. This practice, called variolation, could itself kill. Imagine having to choose that risk for your child.\n\nCowpox was a much milder illness. Could it offer a safer way?",
              "claimIds": [
                "claim.wh121.story2"
              ],
              "sourceIds": [
                "source.wh121.ref1",
                "source.wh121.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh121.story3",
          "heading": "What happened to James",
          "purpose": "Distinguish what happened to James from the later evidence for vaccination.",
          "modules": [
            {
              "id": "module.wh121.story3",
              "type": "prose",
              "body": "In May, Jenner gave James cowpox. The boy felt ill for several days, then recovered. In July, Jenner deliberately exposed him to smallpox. If the idea was wrong, James could have died.\n\nJames stayed well. Would you trust that result for your own family? One child might have escaped smallpox by chance. Families needed to know how often other children stayed well too.\n\nJenner kept collecting cases. By 1801, doctors had much stronger evidence that [[vaccination]] with cowpox protected people against smallpox. Even the name recalls Blossom. The Latin word for cow is vacca.",
              "claimIds": [
                "claim.wh121.story3"
              ],
              "sourceIds": [
                "source.wh121.ref1",
                "source.wh121.ref5",
                "source.wh121.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh121.story4",
          "heading": "Water beyond the front door",
          "purpose": "Show why protecting a household from cholera could require action across a town.",
          "modules": [
            {
              "id": "module.wh121.story4",
              "type": "prose",
              "body": "Half a century later, families in Sunderland, in northeast England, faced a danger that could reach a whole street at once. We now know that drinking water polluted with human waste can spread cholera. At the time, many people blamed foul air.\n\nAn inspector who visited Sunderland in 1850 found a gap between two walls behind John Street. People called it the Stinking Ditch. Nobody would claim it, so the mess stayed put. Across town, few houses had drains connected to sewers. One family could scrub its floors. Who could dig up a whole street and lay pipes to carry the waste away?",
              "claimIds": [
                "claim.wh121.story4"
              ],
              "sourceIds": [
                "source.wh121.ref3",
                "source.wh121.ref6",
                "source.wh121.ref7"
              ]
            },
            {
              "id": "module.wh121.evidence",
              "type": "knowledge",
              "eyebrow": "Find the missing result",
              "title": "Find the missing result",
              "body": "Match each clue to one of three questions. What could officials pay for? What got built? Who stayed well? Then decide which answer is still missing for Sunderland.",
              "items": [
                {
                  "label": "A · The doctor’s account",
                  "detail": "James fell ill with cowpox in May 1796 and recovered. In July he stayed well after exposure to smallpox."
                },
                {
                  "label": "B · The health officer’s report",
                  "detail": "Henry Yeld, Sunderland’s medical officer, said the town’s sewer system was complete by 1860."
                },
                {
                  "label": "C · The funding decision",
                  "detail": "The council had a duty to provide drainage. In May 1856 the General Board of Health approved its plans so it could borrow money for the sewers."
                }
              ],
              "sourceIds": [
                "source.wh121.ref1",
                "source.wh121.ref2",
                "source.wh121.ref4",
                "source.wh121.ref7"
              ],
              "claimIds": [
                "claim.wh121.clue1",
                "claim.wh121.clue2",
                "claim.wh121.clue3",
                "claim.wh121.finding"
              ]
            },
            {
              "id": "module.wh121.finding",
              "type": "prose",
              "body": "C explains how the town could pay. B reports what got built. Only A tells us about anyone’s health, and James lived far from Sunderland. To check whether families were safer, compare cholera cases per thousand residents before and after streets got drains. Did the rate fall more on those streets than on similar streets still waiting?",
              "sourceIds": [
                "source.wh121.ref1",
                "source.wh121.ref2",
                "source.wh121.ref4",
                "source.wh121.ref7"
              ],
              "claimIds": [
                "claim.wh121.clue1",
                "claim.wh121.clue2",
                "claim.wh121.clue3",
                "claim.wh121.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh121.story5",
          "heading": "Who paid for the pipes",
          "purpose": "Trace the steps from a public duty to finished work on a particular street.",
          "modules": [
            {
              "id": "module.wh121.story5",
              "type": "prose",
              "body": "Britain’s Public Health Act of 1848 made town councils like Sunderland’s responsible for drains and water supplies. They could borrow money for construction and repay it from local property taxes called rates.\n\nSunderland needed a further law in 1851 to build its sewer system. An engineer began measuring the town that October. It took nearly five years just to get approval to borrow the money.\n\nDid the work reach John Street? Look for a bill for finished drains naming the street, or a map showing where workers actually laid the pipes.",
              "claimIds": [
                "claim.wh121.story5"
              ],
              "sourceIds": [
                "source.wh121.ref2",
                "source.wh121.ref3",
                "source.wh121.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh121.think",
          "heading": "Your turn",
          "purpose": "A bill for finished drains or a street plan showing new pipes would help show that the town did the work.",
          "modules": [
            {
              "id": "module.wh121.think1",
              "type": "prompt",
              "promptId": "prompt.wh121.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh121.think2",
              "type": "prompt",
              "promptId": "prompt.wh121.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh121.word1",
          "label": "vaccination",
          "kind": "word",
          "primarySectionId": "section.wh121.story3",
          "definition": "A way to help the body learn to defend itself against a particular disease.",
          "gloss": "protection against disease",
          "featured": true,
          "claimIds": [
            "claim.wh121.story3"
          ],
          "sourceIds": [
            "source.wh121.ref1",
            "source.wh121.ref5",
            "source.wh121.ref6"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh121.story1",
        "section.wh121.story2",
        "section.wh121.story3",
        "section.wh121.story4",
        "section.wh121.story5",
        "section.wh121.think"
      ],
      "claimIds": [
        "claim.wh121.story1",
        "claim.wh121.story2",
        "claim.wh121.story3",
        "claim.wh121.story4",
        "claim.wh121.story5",
        "claim.wh121.clue1",
        "claim.wh121.clue2",
        "claim.wh121.clue3",
        "claim.wh121.finding"
      ],
      "sourceIds": [
        "source.wh121.ref1",
        "source.wh121.ref5",
        "source.wh121.ref6",
        "source.wh121.ref3",
        "source.wh121.ref7",
        "source.wh121.ref2",
        "source.wh121.ref4"
      ],
      "mediaIds": [
        "media.wh121.hero"
      ],
      "promptIds": [
        "prompt.wh121.read",
        "prompt.wh121.apply"
      ],
      "heroMediaId": "media.wh121.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined glimpse of eight-year-old James Phipps in a Gloucestershire farmyard in 1796."
    }
  ],
  "claims": [
    {
      "id": "claim.wh121.story1",
      "statement": "In May 1796 Edward Jenner tested an idea about cowpox on eight-year-old James Phipps in Gloucestershire.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref1",
        "source.wh121.ref5",
        "source.wh121.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh121.story2",
      "statement": "People in India and West Africa practised variolation before Jenner’s 1796 experiment.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref1",
        "source.wh121.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh121.story3",
      "statement": "In July 1796 James Phipps stayed well after Jenner exposed him to smallpox following his recovery from cowpox.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref1",
        "source.wh121.ref5",
        "source.wh121.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh121.story4",
      "statement": "An 1851 report on Sunderland described waste in the streets and few private drains connected to sewers.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref3",
        "source.wh121.ref6",
        "source.wh121.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh121.story5",
      "statement": "Sunderland obtained the powers it needed to build a sewer system under a local law in 1851.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref2",
        "source.wh121.ref3",
        "source.wh121.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh121.clue1",
      "statement": "A · The doctor’s account — James fell ill with cowpox in May 1796 and recovered. In July he stayed well after exposure to smallpox.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref1",
        "source.wh121.ref2",
        "source.wh121.ref4",
        "source.wh121.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh121.clue2",
      "statement": "B · The health officer’s report — Henry Yeld, Sunderland’s medical officer, said the town’s sewer system was complete by 1860.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref1",
        "source.wh121.ref2",
        "source.wh121.ref4",
        "source.wh121.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh121.clue3",
      "statement": "C · The funding decision — The council had a duty to provide drainage. In May 1856 the General Board of Health approved its plans so it could borrow money for the sewers.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref1",
        "source.wh121.ref2",
        "source.wh121.ref4",
        "source.wh121.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh121.finding",
      "statement": "C explains how the town could pay. B reports what got built. Only A tells us about anyone’s health, and James lived far from Sunderland. To check whether families were safer, compare cholera cases per thousand residents before and after streets got drains. Did the rate fall more on those streets than on similar streets still waiting?",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref1",
        "source.wh121.ref2",
        "source.wh121.ref4",
        "source.wh121.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh121.ref1",
      "title": "History of smallpox vaccination",
      "publisher": "World Health Organization",
      "url": "https://www.who.int/news-room/spotlight/history-of-vaccination/history-of-smallpox-vaccination",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. WHO’s account of variolation in India and West Africa, the May and July 1796 events involving Nelmes and Phipps, and the wider evidence by 1801.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh121.ref2",
      "title": "The 1848 Public Health Act - UK Parliament",
      "publisher": "UK Parliament",
      "url": "https://www.parliament.uk/about/living-heritage/transformingsociety/towncountry/towns/tyne-and-wear-case-study/about-the-group/public-administration/the-1848-public-health-act/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Closing two paragraphs describe responsibilities for water and drainage in boroughs such as Sunderland, loans repaid through rates and the limits of the Act.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh121.ref3",
      "title": "Sunderland and the Public Health Act - UK Parliament",
      "publisher": "Sunderland and the Public Health Act - UK Parliament",
      "url": "https://www.parliament.uk/about/living-heritage/transformingsociety/towncountry/towns/tyne-and-wear-case-study/about-the-group/public-administration/sunderland-and-the-public-health-act/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Robert Rawlinson’s February 1850 visit and the two extracts from his 1851 report document the Stinking Ditch behind John Street, household waste in streets and scarce drain connections."
    },
    {
      "id": "source.wh121.ref4",
      "title": "Sewerage - UK Parliament",
      "publisher": "Sewerage - UK Parliament",
      "url": "https://www.parliament.uk/about/living-heritage/transformingsociety/towncountry/towns/tyne-and-wear-case-study/about-the-group/nuisances/sewerage/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening and closing paragraphs identify the 1851 local powers, William Crozier’s October survey, the May 1856 approval for borrowing and Henry Yeld’s evidence of completion by 1860."
    },
    {
      "id": "source.wh121.ref5",
      "title": "History of Smallpox | CDC",
      "publisher": "CDC",
      "url": "https://www.cdc.gov/smallpox/about/history.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Early control efforts gives average mortality and scarring, compares deaths from variolation and naturally acquired smallpox, and recounts the 1796 test and further experiments."
    },
    {
      "id": "source.wh121.ref6",
      "title": "100 Places Podcast #2: Cholera, smallpox & immunology | Historic England",
      "publisher": "Historic England",
      "url": "https://historicengland.org.uk/campaigns/100-places/science-discovery/cholera-smallpox-immunology/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The Berkeley segment with Owen Gower discusses Blossom, uncertainty over James’s willingness, further cases and the Latin word vacca. Jane Sidell’s pump segment explains the belief in foul air."
    },
    {
      "id": "source.wh121.ref7",
      "title": "Cholera | World Health Organization",
      "publisher": "World Health Organization",
      "url": "https://www.who.int/news-room/fact-sheets/detail/cholera",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Overview and Symptoms explain transmission through contaminated food or water, the role of human waste and the importance of sanitation."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh121.read",
      "lessonId": "lesson.health.vaccination-and-public-health",
      "kind": "supported-selection",
      "required": true,
      "question": "Why would families want to know what happened to other children besides James?",
      "hint": "Look again at “What happened to James”.",
      "explanation": "Results from many children could tell families whether the same thing kept happening.",
      "options": [
        {
          "label": "They needed to see whether the result held up in other families.",
          "feedback": "Results from many children could tell families whether the same thing kept happening.",
          "id": "option.wh121.choice1"
        },
        {
          "label": "Only a town council could tell whether James had been ill.",
          "feedback": "Look again at “What happened to James”. How many children did the report about James describe?",
          "id": "option.wh121.choice2"
        },
        {
          "label": "Doctors had already tested every child in town.",
          "feedback": "Look again at “What happened to James”. How many children did the report about James describe?",
          "id": "option.wh121.choice3"
        }
      ],
      "bestOptionId": "option.wh121.choice1"
    },
    {
      "id": "prompt.wh121.apply",
      "lessonId": "lesson.health.vaccination-and-public-health",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "What would you look for to check whether a town used its new powers to improve a street's drains? Use the story to explain in one or two sentences.",
      "hint": "Look again at “Who paid for the pipes”. I would look for a record of…",
      "explanation": "A bill for finished drains or a street plan showing new pipes would help show that the town did the work."
    }
  ],
  "cards": [
    {
      "id": "card.wh121.story",
      "title": "James Phipps",
      "category": "person",
      "cardClass": "witness",
      "date": {
        "startYear": 1796,
        "endYear": 1900,
        "display": "c. 1796–1900 CE",
        "approximate": true
      },
      "place": "Gloucestershire and Sunderland in England",
      "significance": "An eight-year-old bore the risk of an experiment that helped change how people prevented smallpox.",
      "revealTitle": "James Phipps",
      "revealBody": "Sarah Nelmes caught cowpox from Blossom. Jenner tested whether cowpox could protect James against smallpox. The word vaccination still carries a reminder of that farmyard connection. Vacca means cow in Latin.",
      "depictionLabel": "Reconstruction · James Phipps",
      "facts": [
        "James was eight in 1796.",
        "The test took place in Gloucestershire, England.",
        "James fell ill with cowpox in May and recovered.",
        "He stayed well after exposure to smallpox in July."
      ],
      "lessonIds": [
        "lesson.health.vaccination-and-public-health"
      ],
      "sourceIds": [
        "source.wh121.ref1",
        "source.wh121.ref5",
        "source.wh121.ref6",
        "source.wh121.ref3",
        "source.wh121.ref7",
        "source.wh121.ref2",
        "source.wh121.ref4"
      ],
      "mediaId": "media.wh121.hero",
      "unlockLessonId": "lesson.health.vaccination-and-public-health",
      "recallPrompt": "How did a cow named Blossom help give vaccination its name?"
    }
  ],
  "media": [
    {
      "id": "media.wh121.hero",
      "locator": mediaLocator('media.wh121.hero'),
      "alt": "A boy in a russet waistcoat looks out from a shadowed barn at a milkmaid carrying a wooden pail beside a brown cow.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "James Phipps",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh121.ref1",
        "source.wh121.ref5",
        "source.wh121.ref6"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/health-vaccination-and-public-health.md#image-lifecycle"
    }
  ]
};
