import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh115Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.india.company-rule-and-rebellion",
      "status": "draft",
      "legacyAliases": [],
      "title": "Company Rule and Rebellion in India",
      "masthead": "1757–1858 CE",
      "place": "Bengal, Awadh and Meerut in India",
      "chronology": {
        "startYear": 1757,
        "endYear": 1858,
        "display": "1757–1858 CE",
        "approximate": false
      },
      "significance": "How did a company that sold goods come to rule so much of India, then lose it?",
      "learningOutcome": "Conquest gave the East India Company access to taxes that helped sustain its power. When soldiers and civilians rose against it, Britain took direct control.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh115.story1",
          "heading": "A prison break at Meerut",
          "purpose": "Introduce the choice facing Indian soldiers who saw their comrades put in chains.",
          "modules": [
            {
              "id": "module.wh115.story1",
              "type": "prose",
              "body": "For about an hour, Indian soldiers at Meerut in northern India watched as 85 of their fellow [[cavalrymen]] were put in chains. Some of the prisoners called out for help. Nobody stepped forward.\n\nThat was May 9, 1857. The very next day, soldiers broke into the jail and set all 85 free.\n\nThe men had gone to prison for refusing to accept ammunition during a practice drill. The army that punished them belonged to a business. How had a trading company gained that much power?",
              "claimIds": [
                "claim.wh115.story1"
              ],
              "sourceIds": [
                "source.wh115.ref2",
                "source.wh115.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh115.story2",
          "heading": "A company collects taxes",
          "purpose": "Trace the money that turned trade into military power.",
          "modules": [
            {
              "id": "module.wh115.story2",
              "type": "prose",
              "body": "In the 1600s, Britain’s East India Company hired Indian soldiers to guard its trading posts. Its merchants brought gold and silver from Britain to buy goods such as cotton cloth.\n\nThen the company’s armies won battles at Plassey in 1757 and Buxar in 1764. In 1765 the Mughal emperor gave the company the right to collect taxes in Bengal, in eastern India.\n\nNow the company could use money collected in India to buy cloth there. It could also pay more soldiers to conquer new territory.",
              "claimIds": [
                "claim.wh115.story2"
              ],
              "sourceIds": [
                "source.wh115.ref1",
                "source.wh115.ref2",
                "source.wh115.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh115.story3",
          "heading": "Losing land and power",
          "purpose": "Connect the losses of rural families and court workers with the concerns of soldiers.",
          "modules": [
            {
              "id": "module.wh115.story3",
              "type": "prose",
              "body": "In 1856 the company took over the northern kingdom of Awadh and forced its ruler, Wajid Ali Shah, into exile. When his court in Lucknow broke up, even the cooks and musicians lost their jobs.\n\nIn farming districts under company rule, higher taxes could force families to grow crops to sell. That left less land for growing their own food.\n\nMany soldiers in the company’s Bengal Army came from villages in Awadh. News of trouble at home traveled straight into camp.",
              "claimIds": [
                "claim.wh115.story3"
              ],
              "sourceIds": [
                "source.wh115.ref2",
                "source.wh115.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh115.story4",
          "heading": "A rumor spreads through camp",
          "purpose": "Explain why fears about religion and trust could make accepting a cartridge risky.",
          "modules": [
            {
              "id": "module.wh115.story4",
              "type": "prose",
              "body": "The trouble at Meerut began with ammunition. A rifle cartridge was a paper packet holding gunpowder and a bullet. Soldiers usually bit the paper open. A rumor spread through the army that grease on cartridges for the new Enfield rifle contained cow and pig fat. Many Hindus hold cows sacred, and Islam forbids eating pork.\n\nAt Meerut, even accepting a familiar practice cartridge could be risky. How would soldiers in other camps know which kind you’d used? They might think you’d gone against your faith. Refuse an order, though, and you could face years in prison.",
              "claimIds": [
                "claim.wh115.story4"
              ],
              "sourceIds": [
                "source.wh115.ref2",
                "source.wh115.ref3",
                "source.wh115.ref4",
                "source.wh115.ref5"
              ]
            },
            {
              "id": "module.wh115.evidence",
              "type": "knowledge",
              "eyebrow": "Which cartridges were they?",
              "title": "Which cartridges were they?",
              "body": "A museum needs a caption for a photograph. Someone suggests “The cartridges the 85 men refused at Meerut.” Find two clues that put that claim in doubt. Then decide what the photograph alone would leave out.",
              "items": [
                {
                  "label": "The museum case",
                  "detail": "The National Army Museum dates its cartridges to around 1857. They were made for the Enfield rifle. The catalog gives no link to Meerut."
                },
                {
                  "label": "The army inquiry",
                  "detail": "The men at Meerut carried shorter guns called carbines. Two witnesses said their unit had made the practice cartridges the previous year."
                },
                {
                  "label": "The warning",
                  "detail": "Before the drill, an officer reported that the men feared other soldiers would mistake any cartridge they used for one of the disputed kind."
                },
                {
                  "label": "The count",
                  "detail": "Of 90 men at the drill, five accepted the cartridges. The 85 who refused were jailed on May 9. Their comrades freed them on May 10."
                }
              ],
              "sourceIds": [
                "source.wh115.ref2",
                "source.wh115.ref4",
                "source.wh115.ref7"
              ],
              "claimIds": [
                "claim.wh115.clue1",
                "claim.wh115.clue2",
                "claim.wh115.clue3",
                "claim.wh115.clue4",
                "claim.wh115.finding"
              ]
            },
            {
              "id": "module.wh115.finding",
              "type": "prose",
              "body": "Try “Enfield cartridges like those at the center of the rumor.” The men carried a different kind of gun, and the museum record gives no evidence that these cartridges ever reached Meerut. A photograph can’t show the cost of saying yes. A soldier who trusted the cartridges could still fear losing the trust of his comrades.",
              "sourceIds": [
                "source.wh115.ref2",
                "source.wh115.ref4",
                "source.wh115.ref7"
              ],
              "claimIds": [
                "claim.wh115.clue1",
                "claim.wh115.clue2",
                "claim.wh115.clue3",
                "claim.wh115.clue4",
                "claim.wh115.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh115.story5",
          "heading": "A different ruler takes over",
          "purpose": "Follow the uprising beyond Meerut and distinguish the end of company rule from the end of British power.",
          "modules": [
            {
              "id": "module.wh115.story5",
              "type": "prose",
              "body": "On May 11, the day after the prison break, rebels took Delhi. As the uprising spread across northern and central India, civilians joined in. Villagers near Meerut sent supplies to the rebels in Delhi. Indian soldiers faced a choice, too. Some fought for the British. Others went home.\n\nBritish forces and their allies crushed the uprising with brutal force. Yet the company lost its power to rule.\n\nIn 1858 Britain’s Parliament handed the company’s territories and armies to the British Crown. The men at Meerut had defied a company. Its armies now answered directly to Britain’s government.",
              "claimIds": [
                "claim.wh115.story5"
              ],
              "sourceIds": [
                "source.wh115.ref2",
                "source.wh115.ref3",
                "source.wh115.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh115.think",
          "heading": "Your turn",
          "purpose": "Higher taxes could force a farmer to grow crops for sale instead of food for the family.",
          "modules": [
            {
              "id": "module.wh115.think1",
              "type": "prompt",
              "promptId": "prompt.wh115.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh115.think2",
              "type": "prompt",
              "promptId": "prompt.wh115.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh115.word1",
          "label": "cavalrymen",
          "kind": "word",
          "primarySectionId": "section.wh115.story1",
          "definition": "Soldiers trained to fight while riding horses.",
          "gloss": "soldiers on horseback",
          "featured": true,
          "claimIds": [
            "claim.wh115.story1"
          ],
          "sourceIds": [
            "source.wh115.ref2",
            "source.wh115.ref4"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh115.story1",
        "section.wh115.story2",
        "section.wh115.story3",
        "section.wh115.story4",
        "section.wh115.story5",
        "section.wh115.think"
      ],
      "claimIds": [
        "claim.wh115.story1",
        "claim.wh115.story2",
        "claim.wh115.story3",
        "claim.wh115.story4",
        "claim.wh115.story5",
        "claim.wh115.clue1",
        "claim.wh115.clue2",
        "claim.wh115.clue3",
        "claim.wh115.clue4",
        "claim.wh115.finding"
      ],
      "sourceIds": [
        "source.wh115.ref2",
        "source.wh115.ref4",
        "source.wh115.ref1",
        "source.wh115.ref6",
        "source.wh115.ref5",
        "source.wh115.ref3",
        "source.wh115.ref7"
      ],
      "mediaIds": [
        "media.wh115.hero"
      ],
      "promptIds": [
        "prompt.wh115.read",
        "prompt.wh115.apply"
      ],
      "heroMediaId": "media.wh115.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view from inside Meerut jail as Indian soldiers come to free their comrades on May 10, 1857."
    }
  ],
  "claims": [
    {
      "id": "claim.wh115.story1",
      "statement": "On May 10, 1857, Indian soldiers at Meerut freed 85 jailed members of the 3rd Bengal Light Cavalry.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh115.ref2",
        "source.wh115.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh115.story2",
      "statement": "In 1765 the Mughal emperor granted the East India Company the right to collect revenue in Bengal.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh115.ref1",
        "source.wh115.ref2",
        "source.wh115.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh115.story3",
      "statement": "Many soldiers in the company’s Bengal Army came from villages in Awadh, a kingdom the company took over in 1856.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh115.ref2",
        "source.wh115.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh115.story4",
      "statement": "Before the Meerut drill, an officer reported that soldiers feared others would accuse them of using the disputed cartridges.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh115.ref2",
        "source.wh115.ref3",
        "source.wh115.ref4",
        "source.wh115.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh115.story5",
      "statement": "The Government of India Act of 1858 transferred the East India Company’s territories and armed forces to the British Crown.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh115.ref2",
        "source.wh115.ref3",
        "source.wh115.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh115.clue1",
      "statement": "The museum case — The National Army Museum dates its cartridges to around 1857. They were made for the Enfield rifle. The catalog gives no link to Meerut.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh115.ref2",
        "source.wh115.ref4",
        "source.wh115.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh115.clue2",
      "statement": "The army inquiry — The men at Meerut carried shorter guns called carbines. Two witnesses said their unit had made the practice cartridges the previous year.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh115.ref2",
        "source.wh115.ref4",
        "source.wh115.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh115.clue3",
      "statement": "The warning — Before the drill, an officer reported that the men feared other soldiers would mistake any cartridge they used for one of the disputed kind.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh115.ref2",
        "source.wh115.ref4",
        "source.wh115.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh115.clue4",
      "statement": "The count — Of 90 men at the drill, five accepted the cartridges. The 85 who refused were jailed on May 9. Their comrades freed them on May 10.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh115.ref2",
        "source.wh115.ref4",
        "source.wh115.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh115.finding",
      "statement": "Try “Enfield cartridges like those at the center of the rumor.” The men carried a different kind of gun, and the museum record gives no evidence that these cartridges ever reached Meerut. A photograph can’t show the cost of saying yes. A soldier who trusted the cartridges could still fear losing the trust of his comrades.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh115.ref2",
        "source.wh115.ref4",
        "source.wh115.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh115.ref1",
      "title": "Parliament and the East India Company - UK Parliament",
      "publisher": "UK Parliament",
      "url": "https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/parliament-and-the-american-colonies-before-1765/parliament-and-the-east-india-company/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening two paragraphs link 17th-century trading posts, victories at Plassey and Buxar, and control over revenue in eastern India.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh115.ref2",
      "title": "Why did the Indian Rebellion happen? | National Army Museum",
      "publisher": "National Army Museum",
      "url": "https://www.nam.ac.uk/explore/why-did-indian-mutiny-happen",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. “East India Company” describes local recruitment. “New cartridges” and “Outbreak” identify the rumor and the 85 freed at Meerut. “Trouble spreads” and “Confined to Bengal” cover Delhi and divided loyalties. “Rulers join the rising” and “Religious and social revolt” cover Awadh and the pressure to grow export crops.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh115.ref3",
      "title": "East India Company and Raj 1785-1858 - UK Parliament",
      "publisher": "UK Parliament",
      "url": "https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/parliament-and-the-american-colonies-before-1765/east-india-company-and-raj-1785-1858/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. “Indian Rising” and “End of Company rule” describe brutal suppression and the 1858 transfer of administration, territory and troops to the Crown. “Did you know?” describes the biting drill.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh115.ref4",
      "title": "Julian Saul Markham David, The Bengal Army and the Outbreak of the Indian Mutiny (PhD thesis, University of Glasgow, 2001)",
      "publisher": "Julian Saul Markham David, The Bengal Army and the Outbreak of the Indian Mutiny (PhD thesis, University of Glasgow, 2001)",
      "url": "https://theses.gla.ac.uk/1742/1/2001davidphd.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Chapter 6, printed pp. 169–170 on Enfield ammunition and pp. 185–189 on Meerut, especially notes 75–78 and 93–94. Craigie’s April warning, the colonel’s count of the men by religion, testimony about locally made blank carbine cartridges, the sentences and the hour of shackling on May 9."
    },
    {
      "id": "source.wh115.ref5",
      "title": "Rebels and the Raj – NCERT, Themes in Indian History, Part III",
      "publisher": "Rebels and the Raj – NCERT, Themes in Indian History, Part III",
      "url": "https://philoid.com/ncert/chapter/lehs302",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening chronology and the Shah Mal account cover Meerut, Delhi and village supplies. Sections 2.2–2.3 document the exile of Wajid Ali Shah, loss of court jobs and news exchanged between village families and army camps."
    },
    {
      "id": "source.wh115.ref6",
      "title": "From Trade to Territory – NCERT, Our Pasts III",
      "publisher": "From Trade to Territory – NCERT, Our Pasts III",
      "url": "https://www.ncertbooks.net/textbook/pdf/hess202.pdf#page=6",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Printed p. 14, paragraphs on the grant of the Diwani in 1765. Bengal revenue could fund purchases of cloth and support the company’s soldiers."
    },
    {
      "id": "source.wh115.ref7",
      "title": "Enfield Pattern 1853 Percussion Rifle Musket cartridges, circa 1857 – National Army Museum",
      "publisher": "Enfield Pattern 1853 Percussion Rifle Musket cartridges, circa 1857 – National Army Museum",
      "url": "https://nam.collections.zetcom.net/en/collection/?q=1972-03-37-1&v=2",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Accession 1972-03-37-1 identifies the model and approximate date. The record does not identify these objects as cartridges offered at Meerut."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh115.read",
      "lessonId": "lesson.india.company-rule-and-rebellion",
      "kind": "supported-selection",
      "required": true,
      "question": "How did winning battles in Bengal help the company pay for more soldiers?",
      "hint": "Look again at “A company collects taxes”.",
      "explanation": "Winning the right to collect taxes gave the company income from the lands it ruled.",
      "options": [
        {
          "label": "It gained the right to collect taxes from people there.",
          "feedback": "Winning the right to collect taxes gave the company income from the lands it ruled.",
          "id": "option.wh115.choice1"
        },
        {
          "label": "It won the right to collect taxes from British soldiers at home.",
          "feedback": "Look again at “A company collects taxes”. Where could the company get money besides selling goods?",
          "id": "option.wh115.choice2"
        },
        {
          "label": "It persuaded Parliament to take over its army right away.",
          "feedback": "Look again at “A company collects taxes”. Where could the company get money besides selling goods?",
          "id": "option.wh115.choice3"
        }
      ],
      "bestOptionId": "option.wh115.choice1"
    },
    {
      "id": "prompt.wh115.apply",
      "lessonId": "lesson.india.company-rule-and-rebellion",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Why might a farmer who never touched a rifle still join the uprising? Use the story to explain in one or two sentences.",
      "hint": "Look again at “Losing land and power”. The company could change what the farmer…",
      "explanation": "Higher taxes could force a farmer to grow crops for sale instead of food for the family."
    }
  ],
  "cards": [
    {
      "id": "card.wh115.story",
      "title": "The 85 at Meerut",
      "category": "people",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1757,
        "endYear": 1858,
        "display": "1757–1858 CE",
        "approximate": false
      },
      "place": "Bengal, Awadh and Meerut in India",
      "significance": "The punishment of 85 cavalrymen became a public test of loyalty to the company and to fellow soldiers.",
      "revealTitle": "The 85 at Meerut",
      "revealBody": "An officer reported that men feared what other soldiers would hear about the drill. Word might spread that they had used the very cartridges people feared would violate their faith.",
      "depictionLabel": "Reconstruction · The 85 at Meerut",
      "facts": [
        "Five of the 90 men at the drill accepted the cartridges.",
        "Hindus and Muslims were among both the five who accepted and the 85 who refused.",
        "On May 9, 1857, the prisoners were put in chains in front of the troops at Meerut.",
        "Their comrades freed them on May 10."
      ],
      "lessonIds": [
        "lesson.india.company-rule-and-rebellion"
      ],
      "sourceIds": [
        "source.wh115.ref2",
        "source.wh115.ref4",
        "source.wh115.ref1",
        "source.wh115.ref6",
        "source.wh115.ref5",
        "source.wh115.ref3",
        "source.wh115.ref7"
      ],
      "mediaId": "media.wh115.hero",
      "unlockLessonId": "lesson.india.company-rule-and-rebellion",
      "recallPrompt": "Why might a soldier hesitate even if he recognized the practice cartridges?"
    }
  ],
  "media": [
    {
      "id": "media.wh115.hero",
      "locator": mediaLocator('media.wh115.hero'),
      "alt": "A rider on a brown horse reaches toward an open wooden gate as two men run in from the dusty road.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The 85 at Meerut",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh115.ref2",
        "source.wh115.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/india-company-rule-and-rebellion.md#image-lifecycle"
    }
  ]
};
