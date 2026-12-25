import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh102Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.india.mughal-empire",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Mughal Empire and Akbar's Court",
      "masthead": "1526–1707 CE",
      "place": "The Mughal Empire in South Asia",
      "chronology": {
        "startYear": 1526,
        "endYear": 1707,
        "display": "1526–1707 CE",
        "approximate": false
      },
      "significance": "How did a harvest in a distant village help pay for an emperor’s armies and court?",
      "learningOutcome": "Akbar’s officials turned crops and prices into tax demands, but governing a large and varied empire depended on cooperation and bargaining with local power holders.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh102.story1",
          "heading": "A field in the accounts",
          "purpose": "Show how a few drops of water could change a farming family’s tax bill.",
          "modules": [
            {
              "id": "module.wh102.story1",
              "type": "prose",
              "body": "How could a wheat field be bigger at sunrise than at sunset?\n\nIn northern India in the late 1500s, a farming family had good reason to watch the morning dew. According to Abu’l Fazl, a historian at the court of the Mughal emperor Akbar, damp could shrink a surveyor’s hemp rope.\n\nIt took more lengths of the shorter rope to reach the far end of the field. On paper, the family now farmed more land. That could mean a bigger tax bill.",
              "claimIds": [
                "claim.wh102.story1"
              ],
              "sourceIds": [
                "source.wh102.ref6",
                "source.wh102.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh102.story2",
          "heading": "Measuring a harvest",
          "purpose": "Trace how officials estimated a crop’s value and set a cash demand.",
          "modules": [
            {
              "id": "module.wh102.story2",
              "type": "prose",
              "body": "Akbar’s surveyors had a clever solution. They laid bamboo rods end to end, joined by iron rings. Now they had a steadier measure. But how much wheat would grow on that land?\n\nAkbar’s finance minister, Todar Mal, surveyed how much farmers grew, what their crops sold for and how much land they planted over ten years. Where officials had enough information, they could estimate a field’s usual harvest from its size and the crop grown there.\n\nLocal prices told them what that harvest was worth in money. They could then set the emperor’s share as a cash tax.",
              "claimIds": [
                "claim.wh102.story2"
              ],
              "sourceIds": [
                "source.wh102.ref2",
                "source.wh102.ref4",
                "source.wh102.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh102.story3",
          "heading": "Collecting what was owed",
          "purpose": "Follow the tax from a village market to the people who kept the emperor’s cavalry in the field.",
          "modules": [
            {
              "id": "module.wh102.story3",
              "type": "prose",
              "body": "To raise the cash, a family might sell wheat at a market set up by a local landholder. That same landholder might help collect the tax.\n\nThe Mughals called these local figures [[zamindars]]. Some commanded troops of their own. The emperor had to bargain with people who could make collection possible or stand in its way.\n\nThese taxes helped run Akbar’s court and pay his army. Akbar paid many officers by giving them the right to receive taxes from particular lands. In return, officers had to supply horsemen for his army.",
              "claimIds": [
                "claim.wh102.story3"
              ],
              "sourceIds": [
                "source.wh102.ref6",
                "source.wh102.ref3",
                "source.wh102.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh102.story4",
          "heading": "An emperor seeks allies",
          "purpose": "Connect Akbar’s search for military allies with the religious diversity of his court.",
          "modules": [
            {
              "id": "module.wh102.story4",
              "type": "prose",
              "body": "Who could command those horsemen? Akbar, a Muslim ruler, gave both Hindus and Muslims high posts. Some Hindu Rajput rulers fought him for years. Others became allies, kept their lands under his rule and made marriage ties with his family.\n\nAt court, Akbar built a hall where Muslim scholars debated questions of faith. Then he widened the invitation. Even Jesuit priests from Portugal came to argue their case. People who disagreed about religion could find a place at the same court.",
              "claimIds": [
                "claim.wh102.story4"
              ],
              "sourceIds": [
                "source.wh102.ref3",
                "source.wh102.ref5"
              ]
            },
            {
              "id": "module.wh102.evidence",
              "type": "knowledge",
              "eyebrow": "Which place paid more?",
              "title": "Which place paid more?",
              "body": "Compare two entries from the Kalinjar district in the Ain-i Akbari. Which place had more measured land? Which faced the bigger tax bill? Can you tell which paid more? The figures are rounded.",
              "items": [
                {
                  "label": "Measured land",
                  "detail": "Shadipur had about 62,800 bighas. Maudha had about 62,500. A bigha was a unit of area."
                },
                {
                  "label": "Tax assessed in cash",
                  "detail": "Officials set Shadipur’s bill at about 2.8 million dams and Maudha’s at about 3 million. A dam was a unit of money."
                },
                {
                  "label": "Collector’s instructions",
                  "detail": "Akbar wanted collectors to seek cash, but they had to allow farmers to pay in crops too."
                }
              ],
              "sourceIds": [
                "source.wh102.ref6",
                "source.wh102.ref4"
              ],
              "claimIds": [
                "claim.wh102.clue1",
                "claim.wh102.clue2",
                "claim.wh102.clue3",
                "claim.wh102.finding"
              ]
            },
            {
              "id": "module.wh102.finding",
              "type": "prose",
              "body": "Shadipur had more measured land, yet Maudha owed about 200,000 dams more. Either place might have paid more. The missing figure is the amount actually collected in each place. Look for collectors’ accounts for the same year, including any grain they accepted.",
              "sourceIds": [
                "source.wh102.ref6",
                "source.wh102.ref4"
              ],
              "claimIds": [
                "claim.wh102.clue1",
                "claim.wh102.clue2",
                "claim.wh102.clue3",
                "claim.wh102.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh102.story5",
          "heading": "A family after a bad harvest",
          "purpose": "Return to the farming family and test what the court’s records reveal about a difficult year.",
          "modules": [
            {
              "id": "module.wh102.story5",
              "type": "prose",
              "body": "Abu’l Fazl gathered figures from across the empire into a book called the Ain-i Akbari. Its district tables look impressively precise. Yet its detailed prices came mostly from around Agra. Imagine using them to judge what a family far away could earn at market.\n\nNow suppose drought shrivels the family’s wheat. Even a perfect bamboo measure won’t tell us how much grain they can spare. They have less to sell, and they still need to eat. Akbar allowed tax relief after disasters. How much did this family pay? We’d need a record of what the collector actually took.",
              "claimIds": [
                "claim.wh102.story5"
              ],
              "sourceIds": [
                "source.wh102.ref6",
                "source.wh102.ref3",
                "source.wh102.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh102.think",
          "heading": "Your turn",
          "purpose": "The tax was based on a usual harvest. This year farmers had less grain to sell.",
          "modules": [
            {
              "id": "module.wh102.think1",
              "type": "prompt",
              "promptId": "prompt.wh102.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh102.think2",
              "type": "prompt",
              "promptId": "prompt.wh102.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh102.word1",
          "label": "zamindars",
          "kind": "word",
          "primarySectionId": "section.wh102.story3",
          "definition": "People with local rights over land and revenue who often helped the Mughal state collect taxes.",
          "gloss": "powerful local landholders",
          "featured": true,
          "claimIds": [
            "claim.wh102.story3"
          ],
          "sourceIds": [
            "source.wh102.ref6",
            "source.wh102.ref3",
            "source.wh102.ref5"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh102.story1",
        "section.wh102.story2",
        "section.wh102.story3",
        "section.wh102.story4",
        "section.wh102.story5",
        "section.wh102.think"
      ],
      "claimIds": [
        "claim.wh102.story1",
        "claim.wh102.story2",
        "claim.wh102.story3",
        "claim.wh102.story4",
        "claim.wh102.story5",
        "claim.wh102.clue1",
        "claim.wh102.clue2",
        "claim.wh102.clue3",
        "claim.wh102.finding"
      ],
      "sourceIds": [
        "source.wh102.ref6",
        "source.wh102.ref4",
        "source.wh102.ref2",
        "source.wh102.ref5",
        "source.wh102.ref3"
      ],
      "mediaIds": [
        "media.wh102.hero"
      ],
      "promptIds": [
        "prompt.wh102.read",
        "prompt.wh102.apply"
      ],
      "heroMediaId": "media.wh102.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined field survey in northern India around 1590. Iron rings linked bamboo rods into a long measure."
    }
  ],
  "claims": [
    {
      "id": "claim.wh102.story1",
      "statement": "Akbar’s court historian reported that damp hemp measuring ropes shrank and disadvantaged cultivators.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref6",
        "source.wh102.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh102.story2",
      "statement": "Surveys under Akbar’s minister Todar Mal used cultivated area, crop yields and prices to set local cash tax rates for different crops.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref2",
        "source.wh102.ref4",
        "source.wh102.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh102.story3",
      "statement": "Local intermediaries called zamindars helped collect land taxes, and some maintained armed forces of their own.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref6",
        "source.wh102.ref3",
        "source.wh102.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh102.story4",
      "statement": "Akbar recruited Hindu and Muslim officers and opened religious debates at court to participants from several faiths.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref3",
        "source.wh102.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh102.story5",
      "statement": "The Ain-i Akbari’s district tables give cash assessments and measured area, while actual collections were a separate figure.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref6",
        "source.wh102.ref3",
        "source.wh102.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh102.clue1",
      "statement": "Measured land — Shadipur had about 62,800 bighas. Maudha had about 62,500. A bigha was a unit of area.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref6",
        "source.wh102.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh102.clue2",
      "statement": "Tax assessed in cash — Officials set Shadipur’s bill at about 2.8 million dams and Maudha’s at about 3 million. A dam was a unit of money.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref6",
        "source.wh102.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh102.clue3",
      "statement": "Collector’s instructions — Akbar wanted collectors to seek cash, but they had to allow farmers to pay in crops too.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref6",
        "source.wh102.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh102.finding",
      "statement": "Shadipur had more measured land, yet Maudha owed about 200,000 dams more. Either place might have paid more. The missing figure is the amount actually collected in each place. Look for collectors’ accounts for the same year, including any grain they accepted.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref6",
        "source.wh102.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh102.ref2",
      "title": "Akbar’s administration and Todar Mal",
      "publisher": "NCERT, India",
      "url": "https://www.ncert.nic.in/textbook/pdf/hees102.pdf#page=35",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. NCERT, India, PDF p. 35, paragraph beginning with Todar Mal’s appointment as finance minister, ties crop yield and price surveys to assessment and land surveys. Regional coverage is qualified using refs 1 and 5.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh102.ref3",
      "title": "2.1 India and International Connections",
      "publisher": "OpenStax, World History II",
      "url": "https://openstax.org/books/world-history-volume-2/pages/2-1-india-and-international-connections",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. OpenStax, World History II, ‘The Mughal Empire’, paragraphs on Akbar before and after Fig. 2.4. Describes local rulers retaining land, Hindu and Muslim appointments, cavalry duties, revenue rights, Jesuit participants in debates and relief during drought or other disasters.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh102.ref6",
      "title": "Peasants, Zamindars and the State",
      "publisher": "Peasants, Zamindars and the State",
      "url": "https://ncert.nic.in/textbook/pdf/lehs204.pdf#page=18",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. NCERT, Themes in Indian History II, §§5–6, pp. 211–214, on markets, armed landholders, revenue assignments, assessed jama, collected hasil and payment in kind. Section 8, pp. 217–220, identifies Abu’l Fazl, district columns 3 and 4, uneven reporting and prices concentrated near Agra. Timeline p. 221 dates Akbar’s reign."
    },
    {
      "id": "source.wh102.ref4",
      "title": "Abu’l Fazl, Ain-i Akbari, volume II",
      "publisher": "Abu’l Fazl, Ain-i Akbari, volume II",
      "url": "https://admin.pmml.gov.in/uploads/cms/documents/rare_books/1789040741_16680689556215--1662356123033Ain-I-Akbari_%282%29.pdf#page=184",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. H. S. Jarrett translation, printed pp. 61–62, ‘The Tanáb’ and ‘The Bigha’, on dew, deliberate wetting, bamboo, rings and area units. Printed p. 166, Sarkár of Kálinjar, Shádípúr row 62,755 bighas 15 biswas and 2,798,329½ dams, Máudhá row 62,530 bighas 7 biswas and 2,998,062 dams. Activity rounds land to hundreds and cash to tenths of a million."
    },
    {
      "id": "source.wh102.ref5",
      "title": "The Mughals",
      "publisher": "The Mughals",
      "url": "https://ncert.nic.in/textbook/pdf/gess104.pdf#page=5",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. NCERT, Our Pasts II, chapter 4, pp. 41–43, passages on relations with Rajputs, mansabdars and jagirdars, and ‘Zabt and Zamindars’. These support resistance and marriage alliances, pay through revenue assignments, the ten-year survey, local crop rates and limits of geographic coverage."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh102.read",
      "lessonId": "lesson.india.mughal-empire",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Akbar's officials check crop prices as well as the size of a field?",
      "hint": "Look again at “Measuring a harvest”.",
      "explanation": "The size and usual harvest gave an amount of grain. Prices helped turn it into money.",
      "options": [
        {
          "label": "They needed to count how many people lived on the farm.",
          "feedback": "Look again at “Measuring a harvest”. In what form did officials write the tax demand?",
          "id": "option.wh102.choice3"
        },
        {
          "label": "They needed to turn the expected harvest into a sum of money.",
          "feedback": "The size and usual harvest gave an amount of grain. Prices helped turn it into money.",
          "id": "option.wh102.choice1"
        },
        {
          "label": "They needed to decide which nobles could enter the court.",
          "feedback": "Look again at “Measuring a harvest”. In what form did officials write the tax demand?",
          "id": "option.wh102.choice2"
        }
      ],
      "bestOptionId": "option.wh102.choice1"
    },
    {
      "id": "prompt.wh102.apply",
      "lessonId": "lesson.india.mughal-empire",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A flood ruins half a village's crop. Why might the old tax figure be hard for farmers to pay? Use the story to explain in one or two sentences.",
      "hint": "Look again at “Measuring a harvest”. The old figure was worked out using…",
      "explanation": "The tax was based on a usual harvest. This year farmers had less grain to sell."
    }
  ],
  "cards": [
    {
      "id": "card.wh102.story",
      "title": "The bamboo measure",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1526,
        "endYear": 1707,
        "display": "1526–1707 CE",
        "approximate": false
      },
      "place": "The Mughal Empire in South Asia",
      "significance": "The length of a surveyor’s measure could change how much of a harvest a family had to give up.",
      "revealTitle": "The bamboo measure",
      "revealBody": "A damp rope shrank. More rope lengths fitted along the same field, making it look larger in the accounts. Akbar’s officials joined bamboo rods with iron rings to keep the measure steadier.",
      "depictionLabel": "Reconstruction · The bamboo measure",
      "facts": [
        "Abu’l Fazl reported that some people dampened measuring ropes on purpose.",
        "A rope could lengthen again as it dried during the day.",
        "One bigha was a square 60 gaz on each side. A gaz was a unit of length.",
        "Surveyors divided each bigha into 20 smaller units called biswas."
      ],
      "lessonIds": [
        "lesson.india.mughal-empire"
      ],
      "sourceIds": [
        "source.wh102.ref6",
        "source.wh102.ref4",
        "source.wh102.ref2",
        "source.wh102.ref5",
        "source.wh102.ref3"
      ],
      "mediaId": "media.wh102.hero",
      "unlockLessonId": "lesson.india.mughal-empire",
      "recallPrompt": "Why might a surveyor who wanted a field to look bigger leave a rope in the dew overnight?"
    }
  ],
  "media": [
    {
      "id": "media.wh102.hero",
      "locator": mediaLocator('media.wh102.hero'),
      "alt": "A surveyor kneels beside a wooden peg as two assistants line up a bamboo measure along a wheat field. A scribe writes under a yellow awning.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The bamboo measure",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh102.ref6",
        "source.wh102.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/india-mughal-empire.md#image-lifecycle"
    }
  ]
};
