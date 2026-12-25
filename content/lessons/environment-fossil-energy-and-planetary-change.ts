import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh130Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.environment.fossil-energy-and-planetary-change",
      "status": "draft",
      "legacyAliases": [],
      "title": "Fossil Energy and Planetary Change",
      "masthead": "c. 1750–1914 CE",
      "place": "Industrial regions and the atmosphere",
      "chronology": {
        "startYear": 1750,
        "endYear": 1914,
        "display": "c. 1750–1914 CE",
        "approximate": true
      },
      "significance": "How can we tell what happened to the coal after it went up a smokestack?",
      "learningOutcome": "People dug up carbon stored underground for millions of years. Burning fuel returned it to the air, where rising carbon dioxide began changing how much heat Earth retained.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh130.story1",
          "heading": "Air from another century",
          "purpose": "Connect an apparent puzzle about weight to the surviving evidence in Antarctic ice.",
          "modules": [
            {
              "id": "module.wh130.story1",
              "type": "prose",
              "body": "Imagine a miner in South Wales around 1890. He picks up a lump of coal and feels its weight in his hand. Burn that lump and you can get more than its weight in a single invisible gas. Where does the extra weight come from?\n\nThere’s a second puzzle. How could anyone tell whether that gas was building up in the air? Far away in Antarctica, tiny bubbles in the ice at Law Dome still hold samples of air from around 1750.",
              "claimIds": [
                "claim.wh130.story1"
              ],
              "sourceIds": [
                "source.wh130.ref2",
                "source.wh130.ref4",
                "source.wh130.ref5",
                "source.wh130.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh130.story2",
          "heading": "A train burns coal",
          "purpose": "Follow coal from a Welsh mine onto a railway and distinguish the fuel from the water it heats.",
          "modules": [
            {
              "id": "module.wh130.story2",
              "type": "prose",
              "body": "Welsh miners loaded coal into little wagons called drams. Some coal went on to fuel the trains that hauled more coal to port. By the 1840s, coal was already the main fuel on Britain’s growing railways.\n\nPicture a railway worker shoveling the miner’s lump into a locomotive’s firebox. The fire boils water in the boiler. Steam pushes pistons back and forth, turning the driving wheels. Now watch what goes into the firebox along with the coal. Air rushes in.",
              "claimIds": [
                "claim.wh130.story2"
              ],
              "sourceIds": [
                "source.wh130.ref4",
                "source.wh130.ref6",
                "source.wh130.ref7",
                "source.wh130.ref12"
              ]
            }
          ]
        },
        {
          "id": "section.wh130.story3",
          "heading": "Carbon leaves the engine",
          "purpose": "Explain why the gas can weigh more than the coal that produced it.",
          "modules": [
            {
              "id": "module.wh130.story3",
              "type": "prose",
              "body": "Millions of years ago, plants grew in swamps. Layers of dead plants slowly turned to coal under heat and pressure. Much of the lump in the miner’s hand was carbon those plants had taken from the air.\n\nIn the fire, each carbon atom that burns completely joins two oxygen atoms from the air to make [[carbon dioxide]]. Just 3 grams of carbon combine with 8 grams of oxygen. That makes 11 grams of gas! Oxygen from the air accounts for most of the weight of the gas leaving the chimney.",
              "claimIds": [
                "claim.wh130.story3"
              ],
              "sourceIds": [
                "source.wh130.ref2",
                "source.wh130.ref4",
                "source.wh130.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh130.story4",
          "heading": "More than one cause",
          "purpose": "Use the scale of trade and a second source of carbon to explain the need for separate records.",
          "modules": [
            {
              "id": "module.wh130.story4",
              "type": "prose",
              "body": "In 1862, ships carried 2 million tons of coal out of Cardiff, a port in South Wales. In 1913 they carried nearly 11 million. Coal fed fires in factories, ships and trains far beyond Wales.\n\nElsewhere, farmers cleared forests to make room for fields. Burning the felled trees also sent carbon dioxide into the air. Researchers use fuel records to estimate one source and changes in forest area to estimate the other. Different estimates of forest clearing give different totals for the gas released.",
              "claimIds": [
                "claim.wh130.story4"
              ],
              "sourceIds": [
                "source.wh130.ref1",
                "source.wh130.ref3",
                "source.wh130.ref6",
                "source.wh130.ref10",
                "source.wh130.ref11"
              ]
            },
            {
              "id": "module.wh130.evidence",
              "type": "knowledge",
              "eyebrow": "Two dates on one piece of ice",
              "title": "Two dates on one piece of ice",
              "body": "Three graph titles have fallen off. Match A, B and C to fuel energy, yearly emissions and concentration in air. Then decide where to plot the reading of 301 parts per million. Does it belong near 1882 or 1913?",
              "items": [
                {
                  "label": "A · The world in 1800",
                  "detail": "The scale uses terawatt-hours, a unit of energy. Coal accounts for almost the entire fossil fuel total at the start of this record."
                },
                {
                  "label": "B · Law Dome sample DE08 239",
                  "detail": "The snow fell around 1882. Scientists date the trapped air to about 1913. They found about 301 carbon dioxide molecules per million molecules of dry air."
                },
                {
                  "label": "C · Two columns from 1850",
                  "detail": "One column covers fossil fuels and industry, the other changes in land use. Both estimate tonnes of carbon dioxide per year."
                }
              ],
              "sourceIds": [
                "source.wh130.ref1",
                "source.wh130.ref2",
                "source.wh130.ref3",
                "source.wh130.ref5",
                "source.wh130.ref8",
                "source.wh130.ref9",
                "source.wh130.ref11"
              ],
              "claimIds": [
                "claim.wh130.clue1",
                "claim.wh130.clue2",
                "claim.wh130.clue3",
                "claim.wh130.finding"
              ]
            },
            {
              "id": "module.wh130.finding",
              "type": "prose",
              "body": "A tracks fuel energy. B measures concentration in air. C estimates yearly emissions. Plot 301 near 1913, the date of the trapped air. Using 1882 would put the reading 31 years too early. How did the air get inside snow that had fallen decades before?",
              "sourceIds": [
                "source.wh130.ref1",
                "source.wh130.ref2",
                "source.wh130.ref3",
                "source.wh130.ref5",
                "source.wh130.ref8",
                "source.wh130.ref9",
                "source.wh130.ref11"
              ],
              "claimIds": [
                "claim.wh130.clue1",
                "claim.wh130.clue2",
                "claim.wh130.clue3",
                "claim.wh130.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh130.story5",
          "heading": "What stayed in the air",
          "purpose": "Use air trapped in snow to trace the buildup and explain its effect on escaping heat.",
          "modules": [
            {
              "id": "module.wh130.story5",
              "type": "prose",
              "body": "At Law Dome, fresh air could slip between grains of buried snow for years. Eventually the weight of new snow squeezed the gaps shut, sealing bubbles into ice. So the air inside can be younger than the snow around it.\n\nCompare a million molecules of air from each of two samples. About 278 were carbon dioxide around 1752. In the sample from around 1913, the count was about 301. Oceans and growing plants had taken up some of the extra gas. The rest had built up in the atmosphere. No bubble can tell us exactly how much came from Welsh coal.\n\nCarbon dioxide absorbs heat rising from Earth and sends some back down. As the gas built up, less heat could escape to space at the same temperature.",
              "claimIds": [
                "claim.wh130.story5"
              ],
              "sourceIds": [
                "source.wh130.ref2",
                "source.wh130.ref5",
                "source.wh130.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh130.think",
          "heading": "Your turn",
          "purpose": "People might clear and burn more forest in the second year.",
          "modules": [
            {
              "id": "module.wh130.think1",
              "type": "prompt",
              "promptId": "prompt.wh130.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh130.think2",
              "type": "prompt",
              "promptId": "prompt.wh130.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh130.word1",
          "label": "carbon dioxide",
          "kind": "word",
          "primarySectionId": "section.wh130.story3",
          "definition": "This gas forms when carbon in fuels such as coal combines with oxygen as it burns.",
          "gloss": "gas containing carbon and oxygen",
          "featured": true,
          "claimIds": [
            "claim.wh130.story3"
          ],
          "sourceIds": [
            "source.wh130.ref2",
            "source.wh130.ref4",
            "source.wh130.ref6"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh130.story1",
        "section.wh130.story2",
        "section.wh130.story3",
        "section.wh130.story4",
        "section.wh130.story5",
        "section.wh130.think"
      ],
      "claimIds": [
        "claim.wh130.story1",
        "claim.wh130.story2",
        "claim.wh130.story3",
        "claim.wh130.story4",
        "claim.wh130.story5",
        "claim.wh130.clue1",
        "claim.wh130.clue2",
        "claim.wh130.clue3",
        "claim.wh130.finding"
      ],
      "sourceIds": [
        "source.wh130.ref2",
        "source.wh130.ref4",
        "source.wh130.ref5",
        "source.wh130.ref6",
        "source.wh130.ref7",
        "source.wh130.ref12",
        "source.wh130.ref1",
        "source.wh130.ref3",
        "source.wh130.ref10",
        "source.wh130.ref11",
        "source.wh130.ref8",
        "source.wh130.ref9"
      ],
      "mediaIds": [
        "media.wh130.hero"
      ],
      "promptIds": [
        "prompt.wh130.read",
        "prompt.wh130.apply"
      ],
      "heroMediaId": "media.wh130.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined scene at a South Wales mine around 1890. Miners called small coal wagons like this one drams."
    }
  ],
  "claims": [
    {
      "id": "claim.wh130.story1",
      "statement": "Ice at Law Dome in Antarctica preserves air from the mid-1700s.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref2",
        "source.wh130.ref4",
        "source.wh130.ref5",
        "source.wh130.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh130.story2",
      "statement": "By the 1840s coal was the main fuel on Britain’s expanding railways.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref4",
        "source.wh130.ref6",
        "source.wh130.ref7",
        "source.wh130.ref12"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh130.story3",
      "statement": "Complete combustion of three grams of carbon produces about eleven grams of carbon dioxide.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref2",
        "source.wh130.ref4",
        "source.wh130.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh130.story4",
      "statement": "Coal exports from Cardiff rose from 2 million tons in 1862 to nearly 11 million in 1913.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref1",
        "source.wh130.ref3",
        "source.wh130.ref6",
        "source.wh130.ref10",
        "source.wh130.ref11"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh130.story5",
      "statement": "Air samples from Law Dome dated to about 1752 and 1913 contain roughly 278 and 301 parts per million of carbon dioxide, respectively.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref2",
        "source.wh130.ref5",
        "source.wh130.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh130.clue1",
      "statement": "A · The world in 1800 — The scale uses terawatt-hours, a unit of energy. Coal accounts for almost the entire fossil fuel total at the start of this record.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref1",
        "source.wh130.ref2",
        "source.wh130.ref3",
        "source.wh130.ref5",
        "source.wh130.ref8",
        "source.wh130.ref9",
        "source.wh130.ref11"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh130.clue2",
      "statement": "B · Law Dome sample DE08 239 — The snow fell around 1882. Scientists date the trapped air to about 1913. They found about 301 carbon dioxide molecules per million molecules of dry air.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref1",
        "source.wh130.ref2",
        "source.wh130.ref3",
        "source.wh130.ref5",
        "source.wh130.ref8",
        "source.wh130.ref9",
        "source.wh130.ref11"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh130.clue3",
      "statement": "C · Two columns from 1850 — One column covers fossil fuels and industry, the other changes in land use. Both estimate tonnes of carbon dioxide per year.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref1",
        "source.wh130.ref2",
        "source.wh130.ref3",
        "source.wh130.ref5",
        "source.wh130.ref8",
        "source.wh130.ref9",
        "source.wh130.ref11"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh130.finding",
      "statement": "A tracks fuel energy. B measures concentration in air. C estimates yearly emissions. Plot 301 near 1913, the date of the trapped air. Using 1882 would put the reading 31 years too early. How did the air get inside snow that had fallen decades before?",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref1",
        "source.wh130.ref2",
        "source.wh130.ref3",
        "source.wh130.ref5",
        "source.wh130.ref8",
        "source.wh130.ref9",
        "source.wh130.ref11"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh130.ref1",
      "title": "Fossil Fuels",
      "publisher": "Our World in Data",
      "url": "https://ourworldindata.org/fossil-fuels?trk=article-ssr-frontend-pulse_little-text-block",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Our World in Data, ‘Global fossil fuel consumption’ and its source note. The global coal, oil and gas series begins in 1800 and draws on Smil’s historical estimates. Coal dominates its opening years.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh130.ref2",
      "title": "Climate change: atmospheric carbon dioxide | NOAA Climate.gov",
      "publisher": "NOAA Climate.gov",
      "url": "https://www.climate.gov/news-features/understanding-climate/climate-change-atmospheric-carbon-dioxide",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. ‘Fossil fuels overwhelm Earth’s natural carbon cycle’ covers ancient plant carbon, the graph from 1750 and uptake by land and sea. The heat discussion explains absorption and re-emission. The ice-core passage gives the preindustrial baseline.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh130.ref3",
      "title": "CO₂ emissions from fossil fuels and land-use change",
      "publisher": "Our World in Data",
      "url": "https://ourworldindata.org/grapher/co2-fossil-plus-land-use?tab=table&time=1850..2025",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Our World in Data, table and chart description. The two categories begin in 1850 and are measured in tonnes of CO₂ per year. No early numerical values inferred from the chart.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh130.ref4",
      "title": "Why do carbon dioxide emissions weigh more than the fuel they originated from?",
      "publisher": "Why do carbon dioxide emissions weigh more than the fuel they originated from?",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=82",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. US Energy Information Administration, opening explanation and coal example. One carbon atom joins two oxygen atoms. Their combined mass ratio of 44 to 12 gives 11 grams of CO₂ per 3 grams of carbon fully oxidized."
    },
    {
      "id": "source.wh130.ref5",
      "title": "Law Dome, Antarctica 2000 Year Ice Core CO₂, CH₄, N₂O and d13C-CO₂ Data",
      "publisher": "Law Dome, Antarctica 2000 Year Ice Core CO₂, CH₄, N₂O and d13C-CO₂ Data",
      "url": "https://www.ncei.noaa.gov/pub/data/paleo/icecore/antarctica/law/law2018co2.txt",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. NOAA NCEI, Rubino et al., CO₂ file. Using age_ice, age_CO2 and CO2ppm, sample DSS 014 gives 1692, 1752 and 278.0 ± 0.6 ppm. DE08 239 gives 1882, 1913 and 301.3 ± 0.6 ppm. Gas dates are estimates."
    },
    {
      "id": "source.wh130.ref6",
      "title": "Coal and Wales: An Introduction",
      "publisher": "Coal and Wales: An Introduction",
      "url": "https://museum.wales/media/59735/COAL-AND-WALES--An-Introduction-3.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Amgueddfa Cymru, account of coal formation and mining tools, ‘The Power of Steam’, ‘Coal Power Everywhere’ and the Cardiff docks discussion. Includes the Lewis Merthyr miner with drams around 1890 and Cardiff’s 1862 and 1913 export figures."
    },
    {
      "id": "source.wh130.ref7",
      "title": "What Makes Steam Locomotive 1385 Work?",
      "publisher": "What Makes Steam Locomotive 1385 Work?",
      "url": "https://npgallery.nps.gov/GetAsset/b35bfd48-8ce8-4a06-84ec-b7d4cfd10d3e#page=19",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. US National Register documentation, description and operating diagram for the 1907 locomotive. Hand firing, boiler, expanding steam, pistons and driving wheels support the general mechanism only."
    },
    {
      "id": "source.wh130.ref8",
      "title": "Revised records of atmospheric trace gases over the last 2000 years from Law Dome, Antarctica",
      "publisher": "Revised records of atmospheric trace gases over the last 2000 years from Law Dome, Antarctica",
      "url": "https://essd.copernicus.org/articles/11/473/2019/index.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Rubino et al., Earth System Science Data (2019), discussion of rapid snow accumulation and bubble closure near Figures 2a and 3a. The authors describe modeled mean gas ages and the spread around each date."
    },
    {
      "id": "source.wh130.ref9",
      "title": "Fossil fuel supply by source",
      "publisher": "Fossil fuel supply by source",
      "url": "https://ourworldindata.org/grapher/energy-mix?metric=by_source&overlay=download-data&source=fossil_fuels",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Our World in Data, world chart and unit description. Energy from fossil fuels is expressed in terawatt-hours, including historical estimates from 1800."
    },
    {
      "id": "source.wh130.ref10",
      "title": "The Carbon Cycle",
      "publisher": "The Carbon Cycle",
      "url": "https://science.nasa.gov/earth/earth-observatory/the-carbon-cycle/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. NASA Earth Observatory, ‘Changes in the Carbon Cycle’ and land-use discussion. Removing forests for crops reduces storage. Fire releases carbon dioxide and vegetation regrowth removes it."
    },
    {
      "id": "source.wh130.ref11",
      "title": "Global Carbon Budget 2021",
      "publisher": "Global Carbon Budget 2021",
      "url": "https://essd.copernicus.org/articles/14/1917/2022/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Friedlingstein et al., abstract, cumulative emissions discussion and Appendix C on modeling land-use change. Energy statistics and reconstructions of land clearance support separate estimates with substantial land-use uncertainty."
    },
    {
      "id": "source.wh130.ref12",
      "title": "An Impressionist in Wales",
      "publisher": "An Impressionist in Wales",
      "url": "https://museum.wales/media/50687/An-Impressionist-in-Wales-PDF_compressed.pdf#page=16",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Amgueddfa Cymru, ‘Docks and coal, coal and docks’. Steam locomotives hauled coal from the South Wales coalfield to the docks in the late Victorian period."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh130.read",
      "lessonId": "lesson.environment.fossil-energy-and-planetary-change",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did burning coal add carbon dioxide to the air?",
      "hint": "Look again at “Carbon leaves the engine”.",
      "explanation": "The engine used the heat while carbon escaped as part of a gas.",
      "options": [
        {
          "label": "Ash pulled carbon dioxide out of the surrounding air.",
          "feedback": "Look again at “Carbon leaves the engine”. Follow the carbon in a lump of coal as it burns.",
          "id": "option.wh130.choice3"
        },
        {
          "label": "Carbon stored underground joined oxygen in the fire.",
          "feedback": "The engine used the heat while carbon escaped as part of a gas.",
          "id": "option.wh130.choice1"
        },
        {
          "label": "Steam from the boiler turned into carbon as it cooled.",
          "feedback": "Look again at “Carbon leaves the engine”. Follow the carbon in a lump of coal as it burns.",
          "id": "option.wh130.choice2"
        }
      ],
      "bestOptionId": "option.wh130.choice1"
    },
    {
      "id": "prompt.wh130.apply",
      "lessonId": "lesson.environment.fossil-energy-and-planetary-change",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine two years when factories burn the same amount of coal. Why might more carbon dioxide enter the air in the second year?",
      "hint": "Look again at “More than one cause”. What else did people burn to make room for fields?",
      "explanation": "People might clear and burn more forest in the second year."
    }
  ],
  "cards": [
    {
      "id": "card.wh130.story",
      "title": "The Law Dome ice cores",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1750,
        "endYear": 1914,
        "display": "c. 1750–1914 CE",
        "approximate": true
      },
      "place": "Industrial regions and the atmosphere",
      "significance": "The air trapped at Law Dome lets scientists measure how the atmosphere changed as industries burned more coal.",
      "revealTitle": "The Law Dome ice cores",
      "revealBody": "Air moved through the spaces between buried snow grains. Those spaces closed slowly as the snow packed into ice. Scientists date the trapped gas separately so they can compare air from different times.",
      "depictionLabel": "Reconstruction · The Law Dome ice cores",
      "facts": [
        "At Law Dome, a sample of air from around 1752 held about 278 parts per million of carbon dioxide.",
        "Snow from 1882 held air dated to about 1913.",
        "That later sample contained about 301 parts per million of carbon dioxide.",
        "Fuel records and estimates of forest clearing help explain the rise recorded in the ice."
      ],
      "lessonIds": [
        "lesson.environment.fossil-energy-and-planetary-change"
      ],
      "sourceIds": [
        "source.wh130.ref2",
        "source.wh130.ref4",
        "source.wh130.ref5",
        "source.wh130.ref6",
        "source.wh130.ref7",
        "source.wh130.ref12",
        "source.wh130.ref1",
        "source.wh130.ref3",
        "source.wh130.ref10",
        "source.wh130.ref11",
        "source.wh130.ref8",
        "source.wh130.ref9"
      ],
      "mediaId": "media.wh130.hero",
      "unlockLessonId": "lesson.environment.fossil-energy-and-planetary-change",
      "recallPrompt": "How can a piece of Antarctic ice hold air 31 years younger than the snow it formed from?"
    }
  ],
  "media": [
    {
      "id": "media.wh130.hero",
      "locator": mediaLocator('media.wh130.hero'),
      "alt": "A miner in a cloth cap studies a piece of coal in a sunbeam beside a wooden wagon heaped with coal.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Law Dome ice cores",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh130.ref2",
        "source.wh130.ref4",
        "source.wh130.ref5",
        "source.wh130.ref6"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/environment-fossil-energy-and-planetary-change.md#image-lifecycle"
    }
  ]
};
