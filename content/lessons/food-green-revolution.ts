import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh158Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.food.green-revolution",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Green Revolution and the Politics of Food",
      "masthead": "c. 1940–1980 CE",
      "place": "Mexico, India and Pakistan",
      "chronology": {
        "startYear": 1940,
        "endYear": 1980,
        "display": "c. 1940–1980 CE",
        "approximate": true
      },
      "significance": "What else did a farmer need to make a bag of new seed pay off?",
      "learningOutcome": "Bigger harvests made food more plentiful, but water, fertilizer and money shaped who could grow them and at what cost.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh158.story1",
          "heading": "A wheat harvest in India",
          "purpose": "Follow a shipment of wheat from Mexico to a decision facing a family in Punjab.",
          "modules": [
            {
              "id": "module.wh158.story1",
              "type": "prose",
              "body": "Imagine kneeling beside a narrow water channel in Punjab, northern India, around 1970. You hold a head of wheat up to the light. Will there be enough grain to feed your family and enough left to sell to pay off a loan?\n\nThe wheat has a surprising history. In the 1940s Mexico’s government helped launch a project to grow more food there. By 1965 farmers in both India and Pakistan were trying new kinds of wheat from that project. In 1966 India imported 18,000 tonnes of Mexican wheat just for seed.",
              "claimIds": [
                "claim.wh158.story1"
              ],
              "sourceIds": [
                "source.wh158.ref4",
                "source.wh158.ref5",
                "source.wh158.ref6",
                "source.wh158.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh158.story2",
          "heading": "What the seed needed",
          "purpose": "Consider why two farmers might make different decisions about borrowing money.",
          "modules": [
            {
              "id": "module.wh158.story2",
              "type": "prose",
              "body": "Go back a few months, to the day you had to decide whether to borrow money for fertilizer. The new wheat could produce a much bigger crop with fertilizer if it got enough water. You had to pay for the fertilizer long before you could sell the wheat.\n\nNow imagine the rains come late. A farmer with a reliable supply of water can still irrigate the field. A neighbor who depends on rain risks a poor harvest with the whole loan still to repay.",
              "claimIds": [
                "claim.wh158.story2"
              ],
              "sourceIds": [
                "source.wh158.ref3",
                "source.wh158.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh158.story3",
          "heading": "Measuring a bigger crop",
          "purpose": "Use an equal area of land to compare harvests.",
          "modules": [
            {
              "id": "module.wh158.story3",
              "type": "prose",
              "body": "Between the harvests of 1961 and 1971, India’s wheat crop more than doubled. Farmers devoted more land to wheat. Did they also get more grain from the same amount of land?\n\nPicture a square of land 100 meters on each side. That’s one hectare. The amount of grain harvested per hectare is the [[yield]]. Double the land and double the grain, and the yield stays the same. A higher selling price won’t change it either.\n\nIn 1971 India’s farmers harvested an average of 456 kilograms more wheat per hectare than in 1961. This jump in yield was part of a much wider change in farming called the Green Revolution.",
              "claimIds": [
                "claim.wh158.story3"
              ],
              "sourceIds": [
                "source.wh158.ref3",
                "source.wh158.ref5"
              ]
            },
            {
              "id": "module.wh158.evidence",
              "type": "knowledge",
              "eyebrow": "The case of the missing hectares",
              "title": "The case of the missing hectares",
              "body": "A reporter says India’s wheat harvest grew in 1974–75 because farmers planted more land. Check the figures from India’s farm records. Which number rules out that explanation? Which one explains how the harvest grew?",
              "items": [
                {
                  "label": "Total wheat harvested",
                  "detail": "From 1973–74 to 1974–75, the harvest rose from 21.78 million to 24.10 million tonnes."
                },
                {
                  "label": "Land under wheat",
                  "detail": "Over the same two seasons, wheat fields covered 18.58 million hectares, then 18.01 million."
                },
                {
                  "label": "Wheat per hectare",
                  "detail": "The average rose from 1,172 to 1,338 kilograms per hectare."
                }
              ],
              "sourceIds": [
                "source.wh158.ref5"
              ],
              "claimIds": [
                "claim.wh158.clue1",
                "claim.wh158.clue2",
                "claim.wh158.clue3",
                "claim.wh158.finding"
              ]
            },
            {
              "id": "module.wh158.finding",
              "type": "prose",
              "body": "The land figure gives the reporter away. Farmers grew wheat on 570,000 fewer hectares. An extra 166 kilograms per hectare on average more than made up for the lost area. These records alone can’t tell us how much credit goes to seed, water or weather.",
              "sourceIds": [
                "source.wh158.ref5"
              ],
              "claimIds": [
                "claim.wh158.clue1",
                "claim.wh158.clue2",
                "claim.wh158.clue3",
                "claim.wh158.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh158.story4",
          "heading": "Who got the benefits",
          "purpose": "Trace the effects of loans and food prices from fields to family meals.",
          "modules": [
            {
              "id": "module.wh158.story4",
              "type": "prose",
              "body": "What price should a sack of wheat fetch? Farmers wanted a price high enough to repay their loans. Families buying wheat wanted it cheap. India and Pakistan encouraged farmers to take a chance on the new wheat by making loans available and supporting grain prices.\n\nAs more grain reached markets, it could bring food prices down. A day’s wages could then buy more flour for a family with no land. But what if nobody hired you that day? Even a record harvest could leave you hungry.",
              "claimIds": [
                "claim.wh158.story4"
              ],
              "sourceIds": [
                "source.wh158.ref3",
                "source.wh158.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh158.story5",
          "heading": "Costs after the harvest",
          "purpose": "Look for the cost of irrigation in the depth of a well.",
          "modules": [
            {
              "id": "module.wh158.story5",
              "type": "prose",
              "body": "By 1980, irrigation reached about two thirds of India’s wheat land. In Punjab, many farmers drew water from wells. Over the following decades, they pumped out water faster than nature could replace it. Fertilizer from fields could also pollute water beyond the farm.\n\nRemember the loan for fertilizer? Years later, some Punjab farmers faced another bill. Groundwater levels had fallen so far that they had to pay to deepen their wells.",
              "claimIds": [
                "claim.wh158.story5"
              ],
              "sourceIds": [
                "source.wh158.ref3",
                "source.wh158.ref5",
                "source.wh158.ref6",
                "source.wh158.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh158.think",
          "heading": "Your turn",
          "purpose": "The farmer pays before harvest and risks losing money if the crop gets too little water.",
          "modules": [
            {
              "id": "module.wh158.think1",
              "type": "prompt",
              "promptId": "prompt.wh158.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh158.think2",
              "type": "prompt",
              "promptId": "prompt.wh158.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh158.word1",
          "label": "yield",
          "kind": "word",
          "primarySectionId": "section.wh158.story3",
          "definition": "The amount harvested from a particular area of land. It lets us compare large and small farms fairly.",
          "gloss": "harvest from a given area",
          "featured": true,
          "claimIds": [
            "claim.wh158.story3"
          ],
          "sourceIds": [
            "source.wh158.ref3",
            "source.wh158.ref5"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh158.story1",
        "section.wh158.story2",
        "section.wh158.story3",
        "section.wh158.story4",
        "section.wh158.story5",
        "section.wh158.think"
      ],
      "claimIds": [
        "claim.wh158.story1",
        "claim.wh158.story2",
        "claim.wh158.story3",
        "claim.wh158.story4",
        "claim.wh158.story5",
        "claim.wh158.clue1",
        "claim.wh158.clue2",
        "claim.wh158.clue3",
        "claim.wh158.finding"
      ],
      "sourceIds": [
        "source.wh158.ref4",
        "source.wh158.ref5",
        "source.wh158.ref6",
        "source.wh158.ref7",
        "source.wh158.ref3",
        "source.wh158.ref8"
      ],
      "mediaIds": [
        "media.wh158.hero"
      ],
      "promptIds": [
        "prompt.wh158.read",
        "prompt.wh158.apply"
      ],
      "heroMediaId": "media.wh158.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined wheat field in Punjab, northern India, around 1970. An irrigation channel runs along the edge of the crop."
    }
  ],
  "claims": [
    {
      "id": "claim.wh158.story1",
      "statement": "India imported 18,000 tonnes of Mexican wheat seed in 1966.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh158.ref4",
        "source.wh158.ref5",
        "source.wh158.ref6",
        "source.wh158.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh158.story2",
      "statement": "Reliable irrigation helped farmers benefit from the new wheat varieties and fertilizer.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh158.ref3",
        "source.wh158.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh158.story3",
      "statement": "India’s average wheat yield rose from 851 kilograms per hectare in 1960–61 to 1,307 in 1970–71.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh158.ref3",
        "source.wh158.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh158.story4",
      "statement": "Lower grain prices helped poor households that bought their food.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh158.ref3",
        "source.wh158.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh158.story5",
      "statement": "Falling groundwater levels in Punjab later forced some farmers to pay to deepen their wells.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh158.ref3",
        "source.wh158.ref5",
        "source.wh158.ref6",
        "source.wh158.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh158.clue1",
      "statement": "Total wheat harvested — From 1973–74 to 1974–75, the harvest rose from 21.78 million to 24.10 million tonnes.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh158.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh158.clue2",
      "statement": "Land under wheat — Over the same two seasons, wheat fields covered 18.58 million hectares, then 18.01 million.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh158.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh158.clue3",
      "statement": "Wheat per hectare — The average rose from 1,172 to 1,338 kilograms per hectare.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh158.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh158.finding",
      "statement": "The land figure gives the reporter away. Farmers grew wheat on 570,000 fewer hectares. An extra 166 kilograms per hectare on average more than made up for the lost area. These records alone can’t tell us how much credit goes to seed, water or weather.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh158.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh158.ref3",
      "title": "World Bank · Green Revolution and wheat varieties",
      "publisher": "fao.org",
      "url": "https://www.fao.org/4/i0279e/i0279e00.pdf#page=18",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Foreword and Summary, especially Social impacts (PDF pp. 9, 13–14), discuss irrigation, unequal gains, wages, the purchasing power of poor families and water pollution. The discussion of yield variability on PDF p. 30 describes early varieties in irrigated areas with high fertilizer use.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh158.ref4",
      "title": "Norman E. Borlaug, Seventh McDougall Memorial Lecture (1971)",
      "publisher": "Norman E. Borlaug, Seventh McDougall Memorial Lecture (1971)",
      "url": "https://www.fao.org/4/c3017e/c3017e.pdf#page=24",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Printed pp. 20–22 cover irrigation, fertilizer, local research, credit and stable grain prices. The Effects of the Green Revolution on Wheat Production dates farm trials and India’s 1966 import of 18 thousand tons of seed. A participant’s account of policy aims."
    },
    {
      "id": "source.wh158.ref5",
      "title": "Government of India, Agricultural Statistics at a Glance 2017",
      "publisher": "Government of India, Agricultural Statistics at a Glance 2017",
      "url": "https://desagri.gov.in/wp-content/uploads/2021/04/Agricultural-Statistics-at-a-Glance-2017.pdf#page=120",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Table 4.7(a), p. 90. National wheat totals of 11.00 and 23.83 million tonnes and yields of 851 and 1,307 kg/ha in 1960–61 and 1970–71. The 1973–74 and 1974–75 rows supply the investigation figures. In 1979–80, 68.32% of wheat area was irrigated."
    },
    {
      "id": "source.wh158.ref6",
      "title": "World Bank, Toward Managing Rural Drinking Water Quality in the State of Punjab, India",
      "publisher": "World Bank, Toward Managing Rural Drinking Water Quality in the State of Punjab, India",
      "url": "https://documents1.worldbank.org/curated/en/106441581422984402/pdf/Toward-Managing-Rural-Drinking-Water-Quality-in-the-State-of-Punjab-India.pdf#page=14",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening discussion of Punjab’s agricultural economy and groundwater describes the 1960s and 1970s, widespread use of tube wells, and withdrawals exceeding recharge decades later."
    },
    {
      "id": "source.wh158.ref7",
      "title": "CIMMYT, Our history",
      "publisher": "CIMMYT, Our history",
      "url": "https://www.cimmyt.org/about/our-history/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening paragraphs trace higher yielding wheat to the Mexican government and Rockefeller Foundation farm productivity program of the 1940s and 1950s."
    },
    {
      "id": "source.wh158.ref8",
      "title": "Punjab Economic Survey 2019–20",
      "publisher": "Punjab Economic Survey 2019–20",
      "url": "https://static.investindia.gov.in/s3fs-public/2020-03/Punjab%20EconomicSurvey-2019-20.pdf#page=62",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Printed p. 56 reports groundwater extraction beyond annual supply and farmers paying to deepen tube wells as water levels declined."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh158.read",
      "lessonId": "lesson.food.green-revolution",
      "kind": "supported-selection",
      "required": true,
      "question": "Which farm got a higher yield than last year?",
      "hint": "Look again at “Measuring a bigger crop”.",
      "explanation": "A higher yield means more grain from the same area.",
      "options": [
        {
          "label": "One that sold the same harvest at a higher price.",
          "feedback": "Look again at “Measuring a bigger crop”. Compare how much grew on each patch of land.",
          "id": "option.wh158.choice3"
        },
        {
          "label": "One that grew more grain on the same land.",
          "feedback": "A higher yield means more grain from the same area.",
          "id": "option.wh158.choice1"
        },
        {
          "label": "One that doubled its land and doubled its grain.",
          "feedback": "Look again at “Measuring a bigger crop”. Compare how much grew on each patch of land.",
          "id": "option.wh158.choice2"
        }
      ],
      "bestOptionId": "option.wh158.choice1"
    },
    {
      "id": "prompt.wh158.apply",
      "lessonId": "lesson.food.green-revolution",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Two farmers buy the same seed. Why might the one who depends on rain hesitate to buy fertilizer?",
      "hint": "Look again at “What the seed needed”. Think about what happens to the money if the rain comes late.",
      "explanation": "The farmer pays before harvest and risks losing money if the crop gets too little water."
    }
  ],
  "cards": [
    {
      "id": "card.wh158.story",
      "title": "The Green Revolution",
      "category": "event",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1940,
        "endYear": 1980,
        "display": "c. 1940–1980 CE",
        "approximate": true
      },
      "place": "Mexico, India and Pakistan",
      "significance": "Bigger harvests changed what families could afford to eat and what farmers could afford to risk.",
      "revealTitle": "The Green Revolution",
      "revealBody": "Lower wheat prices could stretch a family’s food budget. The same price drop meant a farmer had to sell more grain to repay the same loan.",
      "depictionLabel": "Reconstruction · The Green Revolution",
      "facts": [
        "India imported 18,000 tonnes of Mexican wheat seed in 1966.",
        "India’s wheat harvest more than doubled between 1961 and 1971.",
        "By 1980 about two thirds of India’s wheat land had irrigation.",
        "Later, falling groundwater forced some Punjab farmers to pay for deeper wells."
      ],
      "lessonIds": [
        "lesson.food.green-revolution"
      ],
      "sourceIds": [
        "source.wh158.ref4",
        "source.wh158.ref5",
        "source.wh158.ref6",
        "source.wh158.ref7",
        "source.wh158.ref3",
        "source.wh158.ref8"
      ],
      "mediaId": "media.wh158.hero",
      "unlockLessonId": "lesson.food.green-revolution",
      "recallPrompt": "How could the price of wheat look good to a family buying flour and worrying to a farmer with a loan?"
    }
  ],
  "media": [
    {
      "id": "media.wh158.hero",
      "locator": mediaLocator('media.wh158.hero'),
      "alt": "A farmer in a dark blue turban kneels beside a narrow channel and holds a golden wheat head to the light.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Green Revolution",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh158.ref4",
        "source.wh158.ref5",
        "source.wh158.ref6",
        "source.wh158.ref7"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/food-green-revolution.md#image-lifecycle"
    }
  ]
};
