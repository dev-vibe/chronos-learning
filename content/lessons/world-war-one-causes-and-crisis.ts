import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh143Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.world-war-one.causes-and-crisis",
      "status": "draft",
      "legacyAliases": [],
      "title": "Why the First World War Began",
      "masthead": "c. 1871–1914 CE",
      "place": "Sarajevo, Vienna and the capitals of Europe",
      "chronology": {
        "startYear": 1871,
        "endYear": 1914,
        "display": "c. 1871–1914 CE",
        "approximate": true
      },
      "significance": "How did two deaths in one city lead armies across Europe?",
      "learningOutcome": "Rivalries and alliances made a crisis dangerous. Decisions to back an ally, issue demands, mobilize armies and invade neutral territory widened the war.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh143.story1",
          "heading": "The shooting in Sarajevo",
          "purpose": "Introduce the assassination and the month that separated it from war.",
          "modules": [
            {
              "id": "module.wh143.story1",
              "type": "prose",
              "body": "Archduke Franz Ferdinand had argued against war with Serbia. Within weeks of his death, leaders in Vienna would use his murder to justify that very war.\n\nThe archduke was heir to the throne of Austria-Hungary. On June 28, 1914, he and his wife Sophie were riding through Sarajevo, the capital of Bosnia. Their car stopped in front of Gavrilo Princip, a nineteen-year-old Bosnian Serb. He shot and killed them both.\n\nWhat changed in the month between the shots and the declaration of war?",
              "claimIds": [
                "claim.wh143.story1"
              ],
              "sourceIds": [
                "source.wh143.ref9",
                "source.wh143.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh143.story2",
          "heading": "Rivals and allies",
          "purpose": "Connect fears about the empire’s borders to the wider rivalries in Europe.",
          "modules": [
            {
              "id": "module.wh143.story2",
              "type": "prose",
              "body": "Austria-Hungary had made Bosnia part of its empire in 1908. Princip and other young Bosnians wanted the South Slavs of the region to unite across borders. What if whole regions broke away to join neighboring Serbia? That prospect frightened leaders in Vienna.\n\nSome Serbian army officers helped Princip’s group obtain weapons. Vienna had no proof that Serbia’s government had ordered the attack.\n\nOther rivalries ran right across Europe. Britain and Germany had spent years competing to build ever more powerful fleets. Each suspected the other of preparing for a fight.",
              "claimIds": [
                "claim.wh143.story2"
              ],
              "sourceIds": [
                "source.wh143.ref9",
                "source.wh143.ref3",
                "source.wh143.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh143.story3",
          "heading": "A promise from Germany",
          "purpose": "Explain why Germany’s backing made a risky confrontation more attractive in Vienna.",
          "modules": [
            {
              "id": "module.wh143.story3",
              "type": "prose",
              "body": "In Vienna, the army chief wanted war with Serbia. The foreign minister wanted to check with Germany first. If Russia defended Serbia, would Austria-Hungary face Russia alone?\n\nOn July 5, an envoy reached Berlin carrying a letter from Austria’s emperor. Germany’s emperor promised to stand by his ally even if Russia joined the fight. With that danger now shared, most ministers in Vienna favored demands so harsh they expected Serbia to refuse.\n\nOn July 23, Austria-Hungary gave Serbia an [[ultimatum]]. Serbia had just 48 hours to answer. It accepted many demands. Vienna rejected the reply and declared war by telegram on July 28.",
              "claimIds": [
                "claim.wh143.story3"
              ],
              "sourceIds": [
                "source.wh143.ref9",
                "source.wh143.ref2",
                "source.wh143.ref4"
              ]
            },
            {
              "id": "module.wh143.evidence",
              "type": "knowledge",
              "eyebrow": "Eighteen days, then two",
              "title": "Eighteen days, then two",
              "body": "Follow the four dates on this July calendar. In each gap, name one decision still open. Then test the claim that Serbia refused to investigate the murders. Which part of its reply settles the question?",
              "items": [
                {
                  "label": "July 5 · The promise",
                  "detail": "Germany’s emperor pledged support. Vienna’s ministers had yet to agree on their demands."
                },
                {
                  "label": "July 23 · The ultimatum",
                  "detail": "At 6 p.m. Serbia received ten demands. Number six called for a court inquiry in Serbia with officials from Austria-Hungary taking part."
                },
                {
                  "label": "July 25 · The reply",
                  "detail": "Serbia agreed to investigate suspects on its territory. It said its laws barred foreign officials from joining the inquiry, but offered to share some findings."
                },
                {
                  "label": "July 28 · The telegram",
                  "detail": "Austria-Hungary called Serbia’s reply unsatisfactory and declared war."
                }
              ],
              "sourceIds": [
                "source.wh143.ref9",
                "source.wh143.ref2",
                "source.wh143.ref4"
              ],
              "claimIds": [
                "claim.wh143.clue1",
                "claim.wh143.clue2",
                "claim.wh143.clue3",
                "claim.wh143.clue4",
                "claim.wh143.finding"
              ]
            },
            {
              "id": "module.wh143.finding",
              "type": "prose",
              "body": "Vienna had 18 days after the promise to decide what to demand. Serbia had two days to decide what to accept. It agreed to investigate and disputed who could take part. In the three days before war, Vienna could still have explored Serbia’s offer to share results. We can’t know whether talks would have worked.",
              "sourceIds": [
                "source.wh143.ref9",
                "source.wh143.ref2",
                "source.wh143.ref4"
              ],
              "claimIds": [
                "claim.wh143.clue1",
                "claim.wh143.clue2",
                "claim.wh143.clue3",
                "claim.wh143.clue4",
                "claim.wh143.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh143.story4",
          "heading": "Armies prepare to move",
          "purpose": "Show how preparations in the east helped spread the fighting west.",
          "modules": [
            {
              "id": "module.wh143.story4",
              "type": "prose",
              "body": "Russia wanted to protect Serbia without fighting Germany. The generals warned Tsar Nicholas II that calling up part of the army would slow down the rest if Germany joined in. On July 30 the tsar ordered a general mobilization. Men had to report for duty and trains had to carry troops toward the frontiers.\n\nGermany faced Russia to the east and Russia’s ally France to the west. German generals wanted to defeat France quickly while Russia was still gathering its forces. Germany declared war on Russia on August 1 and on France on August 3.",
              "claimIds": [
                "claim.wh143.story4"
              ],
              "sourceIds": [
                "source.wh143.ref9",
                "source.wh143.ref2",
                "source.wh143.ref5",
                "source.wh143.ref6",
                "source.wh143.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh143.story5",
          "heading": "Belgium refuses passage",
          "purpose": "Show how the choice of an invasion route affected Britain’s decision.",
          "modules": [
            {
              "id": "module.wh143.story5",
              "type": "prose",
              "body": "To get around French forts, Germany demanded passage through Belgium. Belgium was neutral. Letting one army cross its land to attack another would mean taking sides. Belgium refused.\n\nIn London, British ministers were divided over whether to fight. Britain had promised to protect Belgium’s right to stay neutral. When German troops crossed the Belgian border on August 4, that promise helped settle the argument. Britain declared war on Germany that night.\n\nA month passed between the murders and the war Franz Ferdinand had opposed. Just seven days later, Britain was at war too.",
              "claimIds": [
                "claim.wh143.story5"
              ],
              "sourceIds": [
                "source.wh143.ref9",
                "source.wh143.ref2",
                "source.wh143.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh143.think",
          "heading": "Your turn",
          "purpose": "They might have been more willing to bargain if attacking Serbia meant facing Russia without German help.",
          "modules": [
            {
              "id": "module.wh143.think1",
              "type": "prompt",
              "promptId": "prompt.wh143.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh143.think2",
              "type": "prompt",
              "promptId": "prompt.wh143.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh143.word1",
          "label": "ultimatum",
          "kind": "word",
          "primarySectionId": "section.wh143.story3",
          "definition": "A warning that someone must meet demands by a set time or face serious consequences.",
          "gloss": "final demands with a deadline",
          "featured": true,
          "claimIds": [
            "claim.wh143.story3"
          ],
          "sourceIds": [
            "source.wh143.ref9",
            "source.wh143.ref2",
            "source.wh143.ref4"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh143.story1",
        "section.wh143.story2",
        "section.wh143.story3",
        "section.wh143.story4",
        "section.wh143.story5",
        "section.wh143.think"
      ],
      "claimIds": [
        "claim.wh143.story1",
        "claim.wh143.story2",
        "claim.wh143.story3",
        "claim.wh143.story4",
        "claim.wh143.story5",
        "claim.wh143.clue1",
        "claim.wh143.clue2",
        "claim.wh143.clue3",
        "claim.wh143.clue4",
        "claim.wh143.finding"
      ],
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref2",
        "source.wh143.ref3",
        "source.wh143.ref8",
        "source.wh143.ref4",
        "source.wh143.ref5",
        "source.wh143.ref6",
        "source.wh143.ref7"
      ],
      "mediaIds": [
        "media.wh143.hero"
      ],
      "promptIds": [
        "prompt.wh143.read",
        "prompt.wh143.apply"
      ],
      "heroMediaId": "media.wh143.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined scene on a Vienna platform in July 1914. Early that month, an envoy carried a letter from Austria’s emperor to Berlin to find out whether Germany would back its ally."
    }
  ],
  "claims": [
    {
      "id": "claim.wh143.story1",
      "statement": "In the years before his assassination, Archduke Franz Ferdinand had opposed war with Serbia.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh143.story2",
      "statement": "Austria-Hungary annexed Bosnia in 1908.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref3",
        "source.wh143.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh143.story3",
      "statement": "On July 5, 1914, Germany’s emperor promised Austria-Hungary support even if Russia intervened.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref2",
        "source.wh143.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh143.story4",
      "statement": "On July 30, Tsar Nicholas II ordered Russia’s general mobilization.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref2",
        "source.wh143.ref5",
        "source.wh143.ref6",
        "source.wh143.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh143.story5",
      "statement": "Britain declared war on Germany on August 4, the day German forces invaded Belgium.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref2",
        "source.wh143.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh143.clue1",
      "statement": "July 5 · The promise — Germany’s emperor pledged support. Vienna’s ministers had yet to agree on their demands.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref2",
        "source.wh143.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh143.clue2",
      "statement": "July 23 · The ultimatum — At 6 p.m. Serbia received ten demands. Number six called for a court inquiry in Serbia with officials from Austria-Hungary taking part.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref2",
        "source.wh143.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh143.clue3",
      "statement": "July 25 · The reply — Serbia agreed to investigate suspects on its territory. It said its laws barred foreign officials from joining the inquiry, but offered to share some findings.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref2",
        "source.wh143.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh143.clue4",
      "statement": "July 28 · The telegram — Austria-Hungary called Serbia’s reply unsatisfactory and declared war.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref2",
        "source.wh143.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh143.finding",
      "statement": "Vienna had 18 days after the promise to decide what to demand. Serbia had two days to decide what to accept. It agreed to investigate and disputed who could take part. In the three days before war, Vienna could still have explored Serbia’s offer to share results. We can’t know whether talks would have worked.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref2",
        "source.wh143.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh143.ref2",
      "title": "4 August 1914 chronology",
      "publisher": "Imperial War Museums",
      "url": "https://www.iwm.org.uk/sites/default/files/press-release/4_August_1914_Factsheet.pdf#page=1",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening summary and Key Dates list the alliances, British debate and sequence of ultimatums and declarations. Timeline entries at 6 a.m., 8:02 a.m. and 2 p.m. document the Belgian refusal, crossing and British protest.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh143.ref3",
      "title": "Naval Race between Germany and Great Britain, 1898–1912",
      "publisher": "International Encyclopedia of the First World War",
      "url": "https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/958962/pdf/1914-1918-Online-naval_race_between_germany_and_great_britain_1898-1912-2015-01-11.pdf#page=3",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Dynamics of a Naval Race, pp. 2–3, and Legacies, p. 4, connect battleship construction to mutual suspicion and distinguish it from the immediate decisions of 1914.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh143.ref9",
      "title": "July Crisis 1914 (1.1) · Annika Mombauer",
      "publisher": "Annika Mombauer",
      "url": "https://encyclopedia.1914-1918-online.net/article/july-crisis-1914-1-1/?format=pdf#page=7",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Sections 2–3 cover the Sarajevo shooting, Franz Ferdinand’s opposition to war, the conspirators’ links to officers and Vienna’s limited evidence. Sections 4–6 cover the ambassador’s July 5 report, July 7 council, 48-hour deadline, reply and mediation proposals. Section 7 discusses disputed responsibility."
    },
    {
      "id": "source.wh143.ref4",
      "title": "Austria-Hungary’s ultimatum, Serbia’s reply and the declaration of war · Truman Library teaching collection",
      "publisher": "Truman Library teaching collection",
      "url": "https://www.trumanlibrary.gov/sites/default/files/WorldWarICharacters-DerekF.pdf#page=24",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Compare point 6 in the July 23 demand and July 25 reply on the judicial inquiry. The reply offers possible disclosure of results and ends with a proposal for outside arbitration. The July 28 telegram calls the reply unsatisfactory and announces war."
    },
    {
      "id": "source.wh143.ref5",
      "title": "Russian Empire · 1914–1918 Online",
      "publisher": "1914–1918 Online",
      "url": "https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/959446/pdf/1914-1918-Online-russian_empire-2014-11-30.pdf#page=3",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Page 3 describes Nicholas II’s hope to limit mobilization to the Austrian front, military objections to partial measures and his July 30 general order."
    },
    {
      "id": "source.wh143.ref6",
      "title": "Pre-war Military Planning (Germany) · Oliver Stein",
      "publisher": "Oliver Stein",
      "url": "https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/959509/pdf/1914-1918-Online-pre-war_military_planning_germany-2021-03-03.pdf#page=3",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Discussion of the two-front problem and Schlieffen’s and Moltke’s plans, pp. 3–5, explains the west-first offensive, Belgian route around fortifications and faster Russian mobilization."
    },
    {
      "id": "source.wh143.ref7",
      "title": "Railways (Russian Empire) · 1914–1918 Online",
      "publisher": "1914–1918 Online",
      "url": "https://encyclopedia.1914-1918-online.net/pdf/1914-1918-Online-railways_russian_empire-2014-10-08.pdf#page=3",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Pages 1–3 discuss Russia’s limited border connections, wartime troop call-ups and military railway operations to assemble troops."
    },
    {
      "id": "source.wh143.ref8",
      "title": "Bosnia and Herzegovina · University of Pittsburgh",
      "publisher": "University of Pittsburgh",
      "url": "https://www.ucis.pitt.edu/crees/sites/default/files/images/documents/Bosnia%20guide%20final.pdf#page=13",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. World War I section and the biographical entry on Gavrilo Princip describe South Slav unity, the membership of Young Bosnia and weapons supplied through the Black Hand."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh143.read",
      "lessonId": "lesson.world-war-one.causes-and-crisis",
      "kind": "supported-selection",
      "required": true,
      "question": "How did Germany’s promise change the risk for Austria-Hungary?",
      "hint": "Look again at “A promise from Germany”.",
      "explanation": "Germany’s backing made a wider fight seem less risky to leaders in Vienna.",
      "options": [
        {
          "label": "It knew Serbia had accepted all of its demands.",
          "feedback": "Look again at “A promise from Germany”. Think about why Austria-Hungary asked for help before sending its demands.",
          "id": "option.wh143.choice2"
        },
        {
          "label": "It could count on Britain to let troops cross Belgium.",
          "feedback": "Look again at “A promise from Germany”. Think about why Austria-Hungary asked for help before sending its demands.",
          "id": "option.wh143.choice3"
        },
        {
          "label": "It could count on help if Russia came to Serbia’s aid.",
          "feedback": "Germany’s backing made a wider fight seem less risky to leaders in Vienna.",
          "id": "option.wh143.choice1"
        }
      ],
      "bestOptionId": "option.wh143.choice1"
    },
    {
      "id": "prompt.wh143.apply",
      "lessonId": "lesson.world-war-one.causes-and-crisis",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine Germany had refused to promise help. Why might leaders in Vienna have spent longer discussing Serbia’s reply?",
      "hint": "Look again at “A promise from Germany”. Who might they have to face alone?",
      "explanation": "They might have been more willing to bargain if attacking Serbia meant facing Russia without German help."
    }
  ],
  "cards": [
    {
      "id": "card.wh143.story",
      "title": "The July Crisis",
      "category": "event",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1871,
        "endYear": 1914,
        "display": "c. 1871–1914 CE",
        "approximate": true
      },
      "place": "Sarajevo, Vienna and the capitals of Europe",
      "significance": "A war over Serbia widened as governments chose how far to back allies and where to send armies.",
      "revealTitle": "The July Crisis",
      "revealBody": "German generals expected to face France and Russia on opposite sides. They wanted a quick victory over France, and a route through Belgium would take their troops around French forts. Belgium refused passage. Germany’s decision to invade helped bring Britain into the war.",
      "depictionLabel": "Reconstruction · The July Crisis",
      "facts": [
        "Franz Ferdinand had opposed war with Serbia before his assassination.",
        "Germany’s emperor promised support 18 days before Vienna delivered its demands.",
        "Serbia agreed to investigate the murders but disputed the role of foreign officials.",
        "Just seven days separated Austria-Hungary’s declaration of war on Serbia from Britain’s declaration against Germany."
      ],
      "lessonIds": [
        "lesson.world-war-one.causes-and-crisis"
      ],
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref2",
        "source.wh143.ref3",
        "source.wh143.ref8",
        "source.wh143.ref4",
        "source.wh143.ref5",
        "source.wh143.ref6",
        "source.wh143.ref7"
      ],
      "mediaId": "media.wh143.hero",
      "unlockLessonId": "lesson.world-war-one.causes-and-crisis",
      "recallPrompt": "How did German plans for a war with Russia put a small neutral country to Germany’s west in danger?"
    }
  ],
  "media": [
    {
      "id": "media.wh143.hero",
      "locator": mediaLocator('media.wh143.hero'),
      "alt": "A messenger in a dark cap hurries past a train, clutching a cream envelope sealed with red wax. A woman in green turns to look.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The July Crisis",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh143.ref9",
        "source.wh143.ref2"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/world-war-one-causes-and-crisis.md#image-lifecycle"
    }
  ]
};
