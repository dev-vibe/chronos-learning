import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh116Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.industry.coal-steam-and-factories",
      "status": "draft",
      "legacyAliases": [],
      "title": "Coal, Steam, and Factories",
      "masthead": "c. 1760–1840 CE",
      "place": "Manchester in northern England",
      "chronology": {
        "startYear": 1760,
        "endYear": 1840,
        "display": "c. 1760–1840 CE",
        "approximate": true
      },
      "significance": "What made so many parts of a new way of working fit together here?",
      "learningOutcome": "Cheaper steam power made mills practical in more places. Manchester also had investors, skilled builders, waterways and people looking for wages.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh116.story1",
          "heading": "Two factories on one street",
          "purpose": "Follow a coal boat into the puzzle of a mill with its own harbor.",
          "modules": [
            {
              "id": "module.wh116.story1",
              "type": "prose",
              "body": "Imagine walking along Union Street in Manchester, in northern England, around 1825. A boat piled high with coal slips under your feet. It comes out in a pool of water surrounded on all sides by the tall brick walls of a cotton mill.\n\nHere in Ancoats, the Murray brothers and their neighbors, McConnel and Kennedy, ran factories where workers spun cotton into yarn. Both firms used steam engines. Why would anyone go to the trouble of bringing a canal right inside a steam mill?",
              "claimIds": [
                "claim.wh116.story1"
              ],
              "sourceIds": [
                "source.wh116.ref2",
                "source.wh116.ref3",
                "source.wh116.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh116.story2",
          "heading": "A problem with steam",
          "purpose": "Find the moment in an engine’s stroke when fuel went to waste.",
          "modules": [
            {
              "id": "module.wh116.story2",
              "type": "prose",
              "body": "Go back to the 1760s, when engineers faced a puzzle of their own. In an engine designed by Thomas Newcomen, a boiler supplied steam to a metal cylinder. Inside it sat a piston, a sliding plug.\n\nA spray of cold water turned the steam back into liquid. The pressure inside dropped, so the air above pushed the piston down. That was the working stroke.\n\nThe spray cooled the metal too. Fresh steam had to heat the cylinder all over again. Making that extra steam cost coal, stroke after stroke.",
              "claimIds": [
                "claim.wh116.story2"
              ],
              "sourceIds": [
                "source.wh116.ref1",
                "source.wh116.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh116.story3",
          "heading": "Two jobs in separate places",
          "purpose": "Connect Watt’s solution to the price of running a mill.",
          "modules": [
            {
              "id": "module.wh116.story3",
              "type": "prose",
              "body": "How could you cool the steam and keep the cylinder hot? Scottish engineer James Watt gave the steam somewhere else to go. He connected the cylinder to a separate chamber called a [[condenser]]. There the steam turned to water while the cylinder stayed hot.\n\nWatt patented his idea in 1769. It took years to make it work on a large scale. For a mill owner, the reward was a smaller coal bill for the same amount of work.",
              "claimIds": [
                "claim.wh116.story3"
              ],
              "sourceIds": [
                "source.wh116.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh116.story4",
          "heading": "A mill by a canal",
          "purpose": "Distinguish water carrying fuel from water driving machinery.",
          "modules": [
            {
              "id": "module.wh116.story4",
              "type": "prose",
              "body": "A mill driven by a waterwheel needed flowing water strong enough to turn it. A steam engine could drive spinning machines beside a perfectly still pool.\n\nNow follow that boat under Union Street. Even an efficient engine needed a steady supply of fuel. Boats could carry heavy loads of coal straight from the Rochdale Canal into the Murrays’ courtyard. They could bring raw cotton in and take yarn out.\n\nThe cotton had often crossed an ocean already. Enslaved people on plantations in the Americas grew much of the cotton Manchester spun.",
              "claimIds": [
                "claim.wh116.story4"
              ],
              "sourceIds": [
                "source.wh116.ref3",
                "source.wh116.ref4",
                "source.wh116.ref6"
              ]
            },
            {
              "id": "module.wh116.evidence",
              "type": "knowledge",
              "eyebrow": "Which workshop gets the order?",
              "title": "Which workshop gets the order?",
              "body": "Imagine a mill with a working boiler and steam engine, a roomful of raw cotton and an empty spinning floor. Who should get the next order, a boiler maker, a machine builder or a spinner? Use these records from different years to decide what each could supply.",
              "items": [
                {
                  "label": "Foundry drawing",
                  "detail": "The museum identifies the works beside the Ashton Canal on Pollard Street as Peel & Williams. The firm made boilers and steam engines."
                },
                {
                  "label": "Machine works record",
                  "detail": "John Hetherington started a business on Pollard Street in 1836. By 1861 his firm built machines for spinning cotton."
                },
                {
                  "label": "Mill account",
                  "detail": "At the Union Street mills, spinners worked upstairs where the spinning machines turned prepared cotton into yarn."
                }
              ],
              "sourceIds": [
                "source.wh116.ref2",
                "source.wh116.ref3",
                "source.wh116.ref7"
              ],
              "claimIds": [
                "claim.wh116.clue1",
                "claim.wh116.clue2",
                "claim.wh116.clue3",
                "claim.wh116.finding"
              ]
            },
            {
              "id": "module.wh116.finding",
              "type": "prose",
              "body": "Order spinning machines from a machine builder. A boiler maker could supply the equipment to make steam, but the mill already has power. Spinners need machines to twist cotton fibers into yarn. The records tell us who could do each job. They leave open whether these particular firms ever filled an order for one another.",
              "sourceIds": [
                "source.wh116.ref2",
                "source.wh116.ref3",
                "source.wh116.ref7"
              ],
              "claimIds": [
                "claim.wh116.clue1",
                "claim.wh116.clue2",
                "claim.wh116.clue3",
                "claim.wh116.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh116.story5",
          "heading": "Work draws more work",
          "purpose": "Explain why mill owners and workers were drawn to the same streets.",
          "modules": [
            {
              "id": "module.wh116.story5",
              "type": "prose",
              "body": "The neighbors on Union Street offer a clue to why Ancoats grew. In their early years, McConnel and Kennedy had coal delivered by road. What else drew mill owners here?\n\nThe partners had made money building and repairing spinning machines. They invested some of it in their own mill. Each new mill meant more orders for local engineers. The next investor could find skilled builders close by.\n\nPeople seeking wages moved into crowded cottages near the mills. Water could reach the very center of the Murrays’ mill. Yet in 1831 the local health board found that over half the homes in Ancoats had no plumbing.",
              "claimIds": [
                "claim.wh116.story5"
              ],
              "sourceIds": [
                "source.wh116.ref2",
                "source.wh116.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh116.think",
          "heading": "Your turn",
          "purpose": "Steam engines needed lots of fuel. Boats could deliver heavy loads of coal right to the mill.",
          "modules": [
            {
              "id": "module.wh116.think1",
              "type": "prompt",
              "promptId": "prompt.wh116.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh116.think2",
              "type": "prompt",
              "promptId": "prompt.wh116.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh116.word1",
          "label": "condenser",
          "kind": "word",
          "primarySectionId": "section.wh116.story3",
          "definition": "A part of an engine that turns steam back into liquid water by cooling it.",
          "gloss": "a chamber that cools steam",
          "featured": true,
          "claimIds": [
            "claim.wh116.story3"
          ],
          "sourceIds": [
            "source.wh116.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh116.story1",
        "section.wh116.story2",
        "section.wh116.story3",
        "section.wh116.story4",
        "section.wh116.story5",
        "section.wh116.think"
      ],
      "claimIds": [
        "claim.wh116.story1",
        "claim.wh116.story2",
        "claim.wh116.story3",
        "claim.wh116.story4",
        "claim.wh116.story5",
        "claim.wh116.clue1",
        "claim.wh116.clue2",
        "claim.wh116.clue3",
        "claim.wh116.finding"
      ],
      "sourceIds": [
        "source.wh116.ref2",
        "source.wh116.ref3",
        "source.wh116.ref4",
        "source.wh116.ref1",
        "source.wh116.ref5",
        "source.wh116.ref6",
        "source.wh116.ref7"
      ],
      "mediaIds": [
        "media.wh116.hero"
      ],
      "promptIds": [
        "prompt.wh116.read",
        "prompt.wh116.apply"
      ],
      "heroMediaId": "media.wh116.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined coal delivery inside a cotton mill courtyard in Ancoats, Manchester, around 1825."
    }
  ],
  "claims": [
    {
      "id": "claim.wh116.story1",
      "statement": "A tunnel beneath Union Street linked the Rochdale Canal to the courtyard basin at Murrays’ Mills in Ancoats.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref2",
        "source.wh116.ref3",
        "source.wh116.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh116.story2",
      "statement": "In a Newcomen engine, spraying water into the cylinder condensed the steam and cooled the metal with it.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref1",
        "source.wh116.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh116.story3",
      "statement": "James Watt patented a separate condenser in 1769 that allowed steam to cool while the cylinder stayed hot.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh116.story4",
      "statement": "Boats could deliver coal and raw cotton through the Rochdale Canal tunnel to Murrays’ Mills.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref3",
        "source.wh116.ref4",
        "source.wh116.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh116.story5",
      "statement": "McConnel and Kennedy used profits from making and repairing spinning machines to help finance their Union Street mill.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref2",
        "source.wh116.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh116.clue1",
      "statement": "Foundry drawing — The museum identifies the works beside the Ashton Canal on Pollard Street as Peel & Williams. The firm made boilers and steam engines.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref2",
        "source.wh116.ref3",
        "source.wh116.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh116.clue2",
      "statement": "Machine works record — John Hetherington started a business on Pollard Street in 1836. By 1861 his firm built machines for spinning cotton.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref2",
        "source.wh116.ref3",
        "source.wh116.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh116.clue3",
      "statement": "Mill account — At the Union Street mills, spinners worked upstairs where the spinning machines turned prepared cotton into yarn.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref2",
        "source.wh116.ref3",
        "source.wh116.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh116.finding",
      "statement": "Order spinning machines from a machine builder. A boiler maker could supply the equipment to make steam, but the mill already has power. Spinners need machines to twist cotton fibers into yarn. The records tell us who could do each job. They leave open whether these particular firms ever filled an order for one another.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref2",
        "source.wh116.ref3",
        "source.wh116.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh116.ref1",
      "title": "James Watt and the separate condenser - Science Museum Blog",
      "publisher": "Science Museum",
      "url": "https://blog.sciencemuseum.org.uk/james-watt-and-the-separate-condenser/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Ben Russell, Science Museum. Opening patent notice and paragraphs following the model photograph explain the 1769 patent, separate cooling, reduced coal consumption and years of development.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh116.ref2",
      "title": "Ancoats: From cotton to cool | Science and Industry Museum",
      "publisher": "Science and Industry Museum",
      "url": "https://blog.scienceandindustrymuseum.org.uk/ancoats-from-cotton-to-cool/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Katie Belshaw, Science and Industry Museum. Sections beside the shoe, Peel & Williams drawing and Loom Street domino identify neighboring cotton firms, the foundry’s products, canal trade, migration for work and the 1831 plumbing finding.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh116.ref3",
      "title": "Ancoats: Cradle of industrialisation",
      "publisher": "Ancoats: Cradle of industrialisation",
      "url": "https://historicengland.org.uk/images-books/publications/ancoats/ancoats",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. English Heritage, 2011, pp. 15–18, especially the paragraphs around figures 11–16. Machine sales and repairs helped fund McConnel and Kennedy’s mill. The account distinguishes their early road deliveries from the Murrays’ Union Street tunnel and describes rotary steam power and upper-floor spinning at both mills."
    },
    {
      "id": "source.wh116.ref4",
      "title": "Industrial Revolution Manchester, Lesson 1–6 Resources",
      "publisher": "Industrial Revolution Manchester, Lesson 1–6 Resources",
      "url": "https://historicengland.org.uk/content/docs/education/explorer/lessons-1-6-resources-industrial-revolution-manchester-pdf/#page=41",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Historic England Education, stop 2, Murray Street, p. 41. Identifies the brothers’ original trade, the courtyard basin and its tunnel to the Rochdale Canal for incoming coal and cotton and outgoing thread."
    },
    {
      "id": "source.wh116.ref5",
      "title": "Thomas Newcomen’s Steam Engine",
      "publisher": "Thomas Newcomen’s Steam Engine",
      "url": "https://physics.weber.edu/carroll/honors/Newcomen.htm",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Weber State University, paragraphs below the 1712 engine drawing. Steam enters from the boiler, water sprays inside the cylinder and atmospheric pressure drives the piston down."
    },
    {
      "id": "source.wh116.ref6",
      "title": "Langworthy Brothers",
      "publisher": "Langworthy Brothers",
      "url": "https://blog.scienceandindustrymuseum.org.uk/langworthy-brothers/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Science and Industry Museum, introductory discussion of Manchester manufacturing and the section on Brazilian trade. Links the city’s raw cotton to enslaved plantation workers across the Americas."
    },
    {
      "id": "source.wh116.ref7",
      "title": "John Hetherington & Sons Ltd",
      "publisher": "John Hetherington & Sons Ltd",
      "url": "https://collection.sciencemuseumgroup.org.uk/people/ap18076",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Science Museum Group Collection, company history, first five paragraphs. Distinguishes the Pollard Street machine tool business founded in 1836 from the spinning machinery documented by 1861."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh116.read",
      "lessonId": "lesson.industry.coal-steam-and-factories",
      "kind": "supported-selection",
      "required": true,
      "question": "How did Watt's change save coal?",
      "hint": "Look again at “A problem with steam”.",
      "explanation": "Keeping the cylinder hot saved fuel that had gone into heating it again after every stroke.",
      "options": [
        {
          "label": "The engine could use cold water in place of steam.",
          "feedback": "Look again at “A problem with steam”. Which part needed warming up again in an older engine?",
          "id": "option.wh116.choice2"
        },
        {
          "label": "The engine could turn a waterwheel without heating any water.",
          "feedback": "Look again at “A problem with steam”. Which part needed warming up again in an older engine?",
          "id": "option.wh116.choice3"
        },
        {
          "label": "The engine could cool the steam while keeping the cylinder hot.",
          "feedback": "Keeping the cylinder hot saved fuel that had gone into heating it again after every stroke.",
          "id": "option.wh116.choice1"
        }
      ],
      "bestOptionId": "option.wh116.choice1"
    },
    {
      "id": "prompt.wh116.apply",
      "lessonId": "lesson.industry.coal-steam-and-factories",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Two towns can buy the same engine. Why might a mill owner choose the one beside a canal? Use the story to explain in one or two sentences.",
      "hint": "Look again at “A mill by a canal”. A boat could bring…",
      "explanation": "Steam engines needed lots of fuel. Boats could deliver heavy loads of coal right to the mill."
    }
  ],
  "cards": [
    {
      "id": "card.wh116.story",
      "title": "Murrays’ Mills",
      "category": "place",
      "cardClass": "witness",
      "date": {
        "startYear": 1760,
        "endYear": 1840,
        "display": "c. 1760–1840 CE",
        "approximate": true
      },
      "place": "Manchester in northern England",
      "significance": "The canal basin inside this Manchester mill shows how steam power changed the use of water in a factory district.",
      "revealTitle": "Murrays’ Mills",
      "revealBody": "A coal boat could pass beneath the walker’s feet. A tunnel ran from the Rochdale Canal into the mill courtyard, where boats could unload fuel for the boilers.",
      "depictionLabel": "Reconstruction · Murrays’ Mills",
      "facts": [
        "Adam and George Murray came from Scotland to build spinning machines.",
        "Their Old Mill rose eight stories above Union Street.",
        "Boulton and Watt engines drove the spinning machinery.",
        "Boats could leave the courtyard carrying yarn."
      ],
      "lessonIds": [
        "lesson.industry.coal-steam-and-factories"
      ],
      "sourceIds": [
        "source.wh116.ref2",
        "source.wh116.ref3",
        "source.wh116.ref4",
        "source.wh116.ref1",
        "source.wh116.ref5",
        "source.wh116.ref6",
        "source.wh116.ref7"
      ],
      "mediaId": "media.wh116.hero",
      "unlockLessonId": "lesson.industry.coal-steam-and-factories",
      "recallPrompt": "What could a walker on Union Street have crossed without seeing it?"
    }
  ],
  "media": [
    {
      "id": "media.wh116.hero",
      "locator": mediaLocator('media.wh116.hero'),
      "alt": "A boatman poles a narrow boat piled with coal toward a worker on a stone quay. An arch opens behind them beneath tall brick mill walls.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Murrays’ Mills",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh116.ref2",
        "source.wh116.ref3",
        "source.wh116.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/industry-coal-steam-and-factories.md#image-lifecycle"
    }
  ]
};
