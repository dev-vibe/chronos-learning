import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh146Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.russia.revolution-and-soviet-state",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Russian Revolution and the Soviet State",
      "masthead": "1917–1928 CE",
      "place": "Petrograd and the Russian countryside",
      "chronology": {
        "startYear": 1917,
        "endYear": 1928,
        "display": "1917–1928 CE",
        "approximate": false
      },
      "significance": "How did the people who brought down a tsar lose the chance to choose who ruled next?",
      "learningOutcome": "War and shortages broke the monarchy's hold. Rival authorities competed for power, and the Bolsheviks used victory in civil war to build a state that allowed little political opposition.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh146.story1",
          "heading": "Soldiers join the crowd",
          "purpose": "Follow the choice that cost the tsar his grip on the capital.",
          "modules": [
            {
              "id": "module.wh146.story1",
              "type": "prose",
              "body": "The soldiers sent to clear the streets of Petrograd had a choice. Would they fire on people demanding bread?\n\nIt was February 1917 by the calendar Russia used then. The First World War had left the capital short of food and fuel. Women from textile mills joined a march, and within days hundreds of thousands of workers were on strike.\n\nSome soldiers refused to shoot. They joined the marchers, still carrying their rifles. Even the generals urged Russia’s emperor, Tsar Nicholas II, to give up his throne. He did.",
              "claimIds": [
                "claim.wh146.story1"
              ],
              "sourceIds": [
                "source.wh146.ref1",
                "source.wh146.ref2",
                "source.wh146.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh146.story2",
          "heading": "Two claims to power",
          "purpose": "Use the two wings of the Tauride Palace to explain why soldiers faced competing orders.",
          "modules": [
            {
              "id": "module.wh146.story2",
              "type": "prose",
              "body": "Two groups now claimed a say in running Russia. You could walk from one to the other without leaving Petrograd’s Tauride Palace.\n\nIn the right wing, members of Russia’s parliament organized a temporary government. In the left wing, a council called a [[soviet]] met. Factory workers and soldiers elected its members.\n\nWhat if the two sides gave a soldier different orders? The council said its orders came first. Soldiers had good reason to listen. They had chosen the people speaking for them.",
              "claimIds": [
                "claim.wh146.story2"
              ],
              "sourceIds": [
                "source.wh146.ref1",
                "source.wh146.ref2",
                "source.wh146.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh146.story3",
          "heading": "The war goes on",
          "purpose": "Trace how a failed attack and the struggle over land helped Lenin’s party win support.",
          "modules": [
            {
              "id": "module.wh146.story3",
              "type": "prose",
              "body": "In February many Russians still wanted to defend their country. The temporary government kept Russia in the war. But a summer attack turned into a retreat. Some soldiers left the army to join their families in taking land from big estates.\n\nVladimir Lenin’s party, the Bolsheviks, promised peace and land. By September they had won control of the Petrograd council. In October their armed supporters seized government buildings and arrested ministers in the Winter Palace. Lenin headed the new government.",
              "claimIds": [
                "claim.wh146.story3"
              ],
              "sourceIds": [
                "source.wh146.ref1",
                "source.wh146.ref2",
                "source.wh146.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh146.story4",
          "heading": "Who gets the harvest",
          "purpose": "Connect the closing of the elected assembly with the spread of government power during civil war.",
          "modules": [
            {
              "id": "module.wh146.story4",
              "type": "prose",
              "body": "In November Russians went to the polls. The Bolsheviks won about a quarter of the seats in an assembly meant to decide how Russia would be governed. In January 1918 they shut it down after a single session.\n\nLenin’s government made peace with Germany, but a civil war spread across Russia. The Bolsheviks, now called Communists, needed to feed their Red Army and hungry towns. They sent collectors into villages to take grain.\n\nThe people who had demanded bread in Petrograd depended on those farmers. Why sow more if the collectors could take the extra grain? Some farmers cut back.",
              "claimIds": [
                "claim.wh146.story4"
              ],
              "sourceIds": [
                "source.wh146.ref2",
                "source.wh146.ref3",
                "source.wh146.ref5"
              ]
            },
            {
              "id": "module.wh146.evidence",
              "type": "knowledge",
              "eyebrow": "A sack of rye for a length of cloth",
              "title": "A sack of rye for a length of cloth",
              "body": "A family has one sack of rye left after feeding everyone and saving seed. They want to swap it for cloth. When do the rules first allow that trade? Can they also vote a different party into power to change the grain rules?",
              "items": [
                {
                  "label": "The collector’s visit, 1920",
                  "detail": "Officials count the sack as surplus. Under the wartime rules they can take surplus grain for the state."
                },
                {
                  "label": "The spring announcement, 1921",
                  "detail": "In a recorded speech, Lenin says families will know their grain tax before harvest. They can trade what remains. Our family has paid in full."
                },
                {
                  "label": "The new union, 1922",
                  "detail": "Four republics form the Soviet Union. The same Communist Party controls the government across all four."
                }
              ],
              "sourceIds": [
                "source.wh146.ref3",
                "source.wh146.ref5"
              ],
              "claimIds": [
                "claim.wh146.clue1",
                "claim.wh146.clue2",
                "claim.wh146.clue3",
                "claim.wh146.finding"
              ]
            },
            {
              "id": "module.wh146.finding",
              "type": "prose",
              "body": "In 1920 the collector can claim the sack. In 1921 the family can swap it for cloth because it has already paid the tax. Four republics still share one ruling party, so voters cannot hand the government to a rival.",
              "sourceIds": [
                "source.wh146.ref3",
                "source.wh146.ref5"
              ],
              "claimIds": [
                "claim.wh146.clue1",
                "claim.wh146.clue2",
                "claim.wh146.clue3",
                "claim.wh146.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh146.story5",
          "heading": "A little room to trade",
          "purpose": "Distinguish a family’s new choices over grain from its power to choose a government.",
          "modules": [
            {
              "id": "module.wh146.story5",
              "type": "prose",
              "body": "In 1921, with farmers in revolt and hunger spreading, Lenin introduced the New Economic Policy. A family would pay a tax in grain. After that, it could sell the extra sacks from a good harvest and keep the earnings.\n\nThe Communists won the civil war and in 1922 formed the Soviet Union. Its name came from councils like the one in the palace. Yet the Communists had crushed their political rivals.\n\nIn 1927 farmers sold the government less grain than it wanted because prices were low. They could turn down a buyer. They couldn’t vote another party into power.",
              "claimIds": [
                "claim.wh146.story5"
              ],
              "sourceIds": [
                "source.wh146.ref2",
                "source.wh146.ref3",
                "source.wh146.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh146.think",
          "heading": "Your turn",
          "purpose": "The farmer could sell the extra grain and keep the earnings.",
          "modules": [
            {
              "id": "module.wh146.think1",
              "type": "prompt",
              "promptId": "prompt.wh146.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh146.think2",
              "type": "prompt",
              "promptId": "prompt.wh146.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh146.word1",
          "label": "soviet",
          "kind": "word",
          "primarySectionId": "section.wh146.story2",
          "definition": "In Petrograd, workers and soldiers chose people to speak for them on this council.",
          "gloss": "council of representatives",
          "featured": true,
          "claimIds": [
            "claim.wh146.story2"
          ],
          "sourceIds": [
            "source.wh146.ref1",
            "source.wh146.ref2",
            "source.wh146.ref4"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh146.story1",
        "section.wh146.story2",
        "section.wh146.story3",
        "section.wh146.story4",
        "section.wh146.story5",
        "section.wh146.think"
      ],
      "claimIds": [
        "claim.wh146.story1",
        "claim.wh146.story2",
        "claim.wh146.story3",
        "claim.wh146.story4",
        "claim.wh146.story5",
        "claim.wh146.clue1",
        "claim.wh146.clue2",
        "claim.wh146.clue3",
        "claim.wh146.finding"
      ],
      "sourceIds": [
        "source.wh146.ref1",
        "source.wh146.ref2",
        "source.wh146.ref4",
        "source.wh146.ref3",
        "source.wh146.ref5"
      ],
      "mediaIds": [
        "media.wh146.hero"
      ],
      "promptIds": [
        "prompt.wh146.read",
        "prompt.wh146.apply"
      ],
      "heroMediaId": "media.wh146.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined encounter between striking workers and soldiers in Petrograd during the February Revolution of 1917."
    }
  ],
  "claims": [
    {
      "id": "claim.wh146.story1",
      "statement": "In February 1917, some troops in Petrograd defied orders and joined striking workers before Nicholas II gave up the throne.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh146.ref1",
        "source.wh146.ref2",
        "source.wh146.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh146.story2",
      "statement": "Workers and soldiers elected representatives to the Petrograd Soviet, which challenged the temporary government’s authority over troops.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh146.ref1",
        "source.wh146.ref2",
        "source.wh146.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh146.story3",
      "statement": "In October 1917 armed supporters of the Bolsheviks seized government buildings in Petrograd and arrested ministers at the Winter Palace.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh146.ref1",
        "source.wh146.ref2",
        "source.wh146.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh146.story4",
      "statement": "During the civil war, the Bolshevik government took grain from farm households to feed the cities.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh146.ref2",
        "source.wh146.ref3",
        "source.wh146.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh146.story5",
      "statement": "Under the New Economic Policy, farm families could sell produce left after tax while the Communist Party retained political control.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh146.ref2",
        "source.wh146.ref3",
        "source.wh146.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh146.clue1",
      "statement": "The collector’s visit, 1920 — Officials count the sack as surplus. Under the wartime rules they can take surplus grain for the state.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh146.ref3",
        "source.wh146.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh146.clue2",
      "statement": "The spring announcement, 1921 — In a recorded speech, Lenin says families will know their grain tax before harvest. They can trade what remains. Our family has paid in full.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh146.ref3",
        "source.wh146.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh146.clue3",
      "statement": "The new union, 1922 — Four republics form the Soviet Union. The same Communist Party controls the government across all four.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh146.ref3",
        "source.wh146.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh146.finding",
      "statement": "In 1920 the collector can claim the sack. In 1921 the family can swap it for cloth because it has already paid the tax. Four republics still share one ruling party, so voters cannot hand the government to a rival.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh146.ref3",
        "source.wh146.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh146.ref1",
      "title": "Revolutions (Russian Empire) (1.0)",
      "publisher": "1914–1918 Online",
      "url": "https://encyclopedia.1914-1918-online.net/article/revolutions-russian-empire/?format=pdf#page=5",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Christopher Read, “From War to Revolution” and the opening of “From February to the October Revolution,” especially the two centers of power and early support for defending Russia. February’s protesters held different views on the war.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh146.ref2",
      "title": "Soviet Union : a country study",
      "publisher": "Library of Congress, Federal Research Division",
      "url": "https://tile.loc.gov/storage-services/master/frd/frdcstdy/so/sovietunioncount00zick/sovietunioncount00zick.pdf#page=143",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Chapter 2, “The February Revolution” and “The Period of Dual Power,” pp. 57–59, cover shortages, soldiers joining workers, the abdication, factory and regiment elections, Order No. 1 and the failed offensive. The following account covers the assembly vote and dissolution.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh146.ref3",
      "title": "Russia : a country study",
      "publisher": "Library of Congress, Federal Research Division",
      "url": "https://tile.loc.gov/storage-services/master/frd/frdcstdy/ru/russiacountrystu00curt/russiacountrystu00curt.pdf#page=180",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Chapter 2 overview, “The Bolshevik Revolution,” the civil war account on pp. 64–65 and “Lenin’s Leadership” on p. 66 cover the Winter Palace arrests, assembly, peace treaty, suppression of rivals, grain seizures, reduced production, tax, four republics and one-party rule. The chronology for fall 1927 notes low prices and reduced grain sales.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh146.ref4",
      "title": "Dual Power (1.0)",
      "publisher": "Dual Power (1.0)",
      "url": "https://encyclopedia.1914-1918-online.net/article/dual-power/?format=pdf#page=1",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Siobhan Peeling, “Formation” and “The Problem of Authority,” pp. 1–4, trace the textile workers’ march, soldiers joining the strike, the two wings of the Tauride Palace, delegates in the hall and the council’s first order."
    },
    {
      "id": "source.wh146.ref5",
      "title": "Vladimir Lenin, Recorded Speeches, 25 April 1921",
      "publisher": "Vladimir Lenin, Recorded Speeches, 25 April 1921",
      "url": "https://www.marxists.org/archive/lenin/works/1921/apr/25.htm",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Part I, “The Tax in Kind,” especially the spring notice of tax due and the incentive to cultivate more land. Later remarks discuss exchange for manufactured goods. Note 2 identifies the decrees allowing sales."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh146.read",
      "lessonId": "lesson.russia.revolution-and-soviet-state",
      "kind": "supported-selection",
      "required": true,
      "question": "Why could the Petrograd council challenge the temporary government?",
      "hint": "Look again at “Two claims to power”.",
      "explanation": "The council included people the soldiers themselves had chosen to speak for them.",
      "options": [
        {
          "label": "Soldiers might follow the representatives they had picked.",
          "feedback": "The council included people the soldiers themselves had chosen to speak for them.",
          "id": "option.wh146.choice1"
        },
        {
          "label": "The tsar had given the council command before he left.",
          "feedback": "Look again at “Two claims to power”. Whose orders would a soldier trust after the protests?",
          "id": "option.wh146.choice2"
        },
        {
          "label": "The council had already collected the countryside’s grain.",
          "feedback": "Look again at “Two claims to power”. Whose orders would a soldier trust after the protests?",
          "id": "option.wh146.choice3"
        }
      ],
      "bestOptionId": "option.wh146.choice1"
    },
    {
      "id": "prompt.wh146.apply",
      "lessonId": "lesson.russia.revolution-and-soviet-state",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a farmer can plant one extra field. Why might the new tax rule make the work worth doing?",
      "hint": "Look again at “A little room to trade”. What could the family do after paying the tax?",
      "explanation": "The farmer could sell the extra grain and keep the earnings."
    }
  ],
  "cards": [
    {
      "id": "card.wh146.story",
      "title": "The Tauride Palace",
      "category": "place",
      "cardClass": "witness",
      "date": {
        "startYear": 1917,
        "endYear": 1928,
        "display": "1917–1928 CE",
        "approximate": false
      },
      "place": "Petrograd and the Russian countryside",
      "significance": "Two groups under one roof could each influence what armed soldiers did on the streets of Petrograd.",
      "revealTitle": "The Tauride Palace",
      "revealBody": "In the right wing, politicians put together a temporary government. In the left, elected representatives of workers and soldiers gathered to debate. The government needed troops who might take their orders from across the building.",
      "depictionLabel": "Reconstruction · The Tauride Palace",
      "facts": [
        "Russia’s parliament had met in the palace since 1906.",
        "Factories and army units chose delegates to the council.",
        "Visitors ate, slept and debated in the council hall.",
        "The council issued Order No. 1 on March 1 by Russia’s calendar."
      ],
      "lessonIds": [
        "lesson.russia.revolution-and-soviet-state"
      ],
      "sourceIds": [
        "source.wh146.ref1",
        "source.wh146.ref2",
        "source.wh146.ref4",
        "source.wh146.ref3",
        "source.wh146.ref5"
      ],
      "mediaId": "media.wh146.hero",
      "unlockLessonId": "lesson.russia.revolution-and-soviet-state",
      "recallPrompt": "Why could a short walk across a palace take you from one center of power to another in 1917?"
    }
  ],
  "media": [
    {
      "id": "media.wh146.hero",
      "locator": mediaLocator('media.wh146.hero'),
      "alt": "A woman in a red shawl raises a mittened hand as a young soldier turns from his line toward the crowd on a snowy street.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Tauride Palace",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh146.ref1",
        "source.wh146.ref2",
        "source.wh146.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/russia-revolution-and-soviet-state.md#image-lifecycle"
    }
  ]
};
