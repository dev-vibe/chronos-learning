import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh144Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.world-war-one.global-industrial-war",
      "status": "draft",
      "legacyAliases": [],
      "title": "The First World War as Global Industrial War",
      "masthead": "1914–1918 CE",
      "place": "India, France and Britain",
      "chronology": {
        "startYear": 1914,
        "endYear": 1918,
        "display": "1914–1918 CE",
        "approximate": false
      },
      "significance": "What had to travel halfway around the world to keep a line of trenches supplied?",
      "learningOutcome": "The front depended on soldiers, factories and transport from across empires. The same systems that moved people and weapons also carried and inspected their letters.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh144.story1",
          "heading": "Pepper in a soldier’s letter",
          "purpose": "Introduce the problem of writing home when an officer also reads the mail.",
          "modules": [
            {
              "id": "module.wh144.story1",
              "type": "prose",
              "body": "Suppose you have news for your family in India. You want them to understand every word. You also know a British officer may read your letter first. How do you make the same sentence clear to one reader and puzzling to another?\n\nDuring the First World War, one Indian soldier found an unusual way to describe the fighting. Black pepper, he wrote home, was much stronger than red pepper. Several other soldiers mentioned the very same spices.",
              "claimIds": [
                "claim.wh144.story1"
              ],
              "sourceIds": [
                "source.wh144.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh144.story2",
          "heading": "Across the ocean to France",
          "purpose": "Trace the journey of the people Britain drew into the war through its empire.",
          "modules": [
            {
              "id": "module.wh144.story2",
              "type": "prose",
              "body": "When Germany invaded France in 1914, Britain needed trained soldiers quickly to help defend the ports along the English Channel. Britain ruled much of India and could send men from the Indian Army.\n\nShips carried troops through Egypt’s Suez Canal to Marseille in southern France. Cooks, carpenters and men who cared for horses made the journey too. While some headed north to the fighting in France and Belgium, other Indian units fought in East Africa and Mesopotamia, in what is now Iraq.",
              "claimIds": [
                "claim.wh144.story2"
              ],
              "sourceIds": [
                "source.wh144.ref1",
                "source.wh144.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh144.story3",
          "heading": "Life in the trenches",
          "purpose": "Connect the cost of gaining ground to the daily problem of keeping it.",
          "modules": [
            {
              "id": "module.wh144.story3",
              "type": "prose",
              "body": "On the Western Front, both sides dug long ditches called trenches for shelter from gunfire. That first winter, water flooded the trenches. Some Indian soldiers still lacked warm clothes.\n\nIn March 1915, British and Indian troops captured the French village of Neuve Chapelle in a day. Orders and extra troops were slow to arrive. German soldiers fought back. After three days, the attackers had gained little ground and suffered over 11,000 casualties. That count included men killed, wounded or missing.\n\nEven when the line stood still, soldiers ate through their food supplies and used up ammunition defending it. Ships brought more to French ports. Trains carried it inland. Horses and trucks took over where the rails ended.",
              "claimIds": [
                "claim.wh144.story3"
              ],
              "sourceIds": [
                "source.wh144.ref1",
                "source.wh144.ref2",
                "source.wh144.ref4",
                "source.wh144.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh144.story4",
          "heading": "Heat in a London factory",
          "purpose": "Follow the demand for ammunition back to the people who made it.",
          "modules": [
            {
              "id": "module.wh144.story4",
              "type": "prose",
              "body": "After Neuve Chapelle, the British commander in France blamed a shortage of shells, the ammunition fired by big guns. Britain appointed a minister to oversee the supply of weapons and ammunition.\n\nThree years later, in 1918, artist Anna Airy stood inside a London factory where workers shaped red-hot metal into shells. She faced a peculiar race. The metal cooled so fast that its color changed in minutes. Meanwhile, the heat was drying out the paint she needed to capture that glow.",
              "claimIds": [
                "claim.wh144.story4"
              ],
              "sourceIds": [
                "source.wh144.ref3",
                "source.wh144.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh144.story5",
          "heading": "Who read the mail",
          "purpose": "Resolve the pepper comparison and ask whether a code could work for both readers.",
          "modules": [
            {
              "id": "module.wh144.story5",
              "type": "prose",
              "body": "While supplies traveled toward the trenches, letters made the long journey back to India. A military [[censor]] could read them and stop news from getting through. Some soldiers tried to slip news past him by writing in code.\n\nBlack pepper stood for Indian troops and red for British troops. The writer seems to have meant that Indian soldiers fought more fiercely. The trouble was that censors could work out many of these comparisons.\n\nSome men wove Punjabi sayings or Urdu poetry into their letters. Those could puzzle even an expert reader. But what if the family back home missed the point too?",
              "claimIds": [
                "claim.wh144.story5"
              ],
              "sourceIds": [
                "source.wh144.ref2"
              ]
            },
            {
              "id": "module.wh144.evidence",
              "type": "knowledge",
              "eyebrow": "The censor and the artist",
              "title": "The censor and the artist",
              "body": "Try sorting three clues. For each one, decide who could check it firsthand at work. Choose the mail censor, Anna Airy or neither.",
              "items": [
                {
                  "label": "The pair of spices",
                  "detail": "Black and red pepper turned up together in letters from several soldiers."
                },
                {
                  "label": "The shoes",
                  "detail": "The floor at the London forge got hot enough to burn the artist’s shoes."
                },
                {
                  "label": "The stronger pepper",
                  "detail": "The writer’s family understood exactly which soldiers he thought fought harder."
                }
              ],
              "sourceIds": [
                "source.wh144.ref2",
                "source.wh144.ref3"
              ],
              "claimIds": [
                "claim.wh144.clue1",
                "claim.wh144.clue2",
                "claim.wh144.clue3",
                "claim.wh144.finding"
              ]
            },
            {
              "id": "module.wh144.finding",
              "type": "prose",
              "body": "The censor could compare letters and spot the repeated pair. Airy felt the heat herself and recalled burning her shoes. Neither could see how the family read the comparison. A reply discussing the two groups of soldiers would be a useful clue.",
              "sourceIds": [
                "source.wh144.ref2",
                "source.wh144.ref3"
              ],
              "claimIds": [
                "claim.wh144.clue1",
                "claim.wh144.clue2",
                "claim.wh144.clue3",
                "claim.wh144.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh144.think",
          "heading": "Your turn",
          "purpose": "Without regular food and ammunition the soldiers could go hungry or run out of ways to defend the trench.",
          "modules": [
            {
              "id": "module.wh144.think1",
              "type": "prompt",
              "promptId": "prompt.wh144.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh144.think2",
              "type": "prompt",
              "promptId": "prompt.wh144.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh144.word1",
          "label": "censor",
          "kind": "word",
          "primarySectionId": "section.wh144.story5",
          "definition": "Someone with the power to read and block letters before they reach their intended readers.",
          "gloss": "official who checks messages",
          "featured": true,
          "claimIds": [
            "claim.wh144.story5"
          ],
          "sourceIds": [
            "source.wh144.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh144.story1",
        "section.wh144.story2",
        "section.wh144.story3",
        "section.wh144.story4",
        "section.wh144.story5",
        "section.wh144.think"
      ],
      "claimIds": [
        "claim.wh144.story1",
        "claim.wh144.story2",
        "claim.wh144.story3",
        "claim.wh144.story4",
        "claim.wh144.story5",
        "claim.wh144.clue1",
        "claim.wh144.clue2",
        "claim.wh144.clue3",
        "claim.wh144.finding"
      ],
      "sourceIds": [
        "source.wh144.ref2",
        "source.wh144.ref1",
        "source.wh144.ref4",
        "source.wh144.ref5",
        "source.wh144.ref3"
      ],
      "mediaIds": [
        "media.wh144.hero"
      ],
      "promptIds": [
        "prompt.wh144.read",
        "prompt.wh144.apply"
      ],
      "heroMediaId": "media.wh144.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined pause to write home behind the Western Front in northern France, autumn 1914."
    }
  ],
  "claims": [
    {
      "id": "claim.wh144.story1",
      "statement": "An Indian soldier serving in the First World War wrote home comparing the strength of black and red pepper.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh144.story2",
      "statement": "In the autumn of 1914, troops from British India landed at Marseille in southern France.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref1",
        "source.wh144.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh144.story3",
      "statement": "At Neuve Chapelle in March 1915, British and Indian troops captured the village but suffered heavy losses for a small gain in territory.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref1",
        "source.wh144.ref2",
        "source.wh144.ref4",
        "source.wh144.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh144.story4",
      "statement": "In 1918 Anna Airy painted a shell forge at Hackney Marshes in London.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref3",
        "source.wh144.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh144.story5",
      "statement": "Some Indian soldiers used black pepper for Indian troops and red pepper for British troops in letters subject to censorship.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh144.clue1",
      "statement": "The pair of spices — Black and red pepper turned up together in letters from several soldiers.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref2",
        "source.wh144.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh144.clue2",
      "statement": "The shoes — The floor at the London forge got hot enough to burn the artist’s shoes.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref2",
        "source.wh144.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh144.clue3",
      "statement": "The stronger pepper — The writer’s family understood exactly which soldiers he thought fought harder.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref2",
        "source.wh144.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh144.finding",
      "statement": "The censor could compare letters and spot the repeated pair. Airy felt the heat herself and recalled burning her shoes. Neither could see how the family read the comparison. A reply discussing the two groups of soldiers would be a useful clue.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref2",
        "source.wh144.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh144.ref1",
      "title": "CONTEXT OF THE INDIAN ARMY IN WWI",
      "publisher": "Tara Arts, hosted by Imperial War Museums",
      "url": "https://www.iwm.org.uk/sites/default/files/fwwc/2021-02/Tara%20Arts%27%20Education%20Resource%20Pack%20Subterranean%20Sepoys%281%29.pdf#page=11",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. PDF pp. 7 and 11, ‘Understanding the British Indian Army in 1914’ and ‘Context of the Indian Army in WWI’. The map traces the route through Egypt to Marseille. The text lists support roles, other fronts, the need for trained troops to protect Channel ports and the trench lines.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh144.ref2",
      "title": "Sepoy Letters (India) | International Encyclopedia of the First World War (WW1)",
      "publisher": "1914–1918 Online",
      "url": "https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/960295/pdf/1914-1918-Online-sepoy_letters_india-2016-01-11.pdf#page=3",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. ‘Letter Writing and Censorship’, pp. 2–3, notes 18–26, covers military checks, Howell’s staff, selection and translation of extracts, pepper imagery, Punjabi proverbs and Urdu poetry. Note 25 cites Indian Voices of the Great War, p. 49. ‘Morale and the Experience of Battle’ covers wet trenches, clothing shortages and losses at Neuve Chapelle.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh144.ref3",
      "title": "Blavatnik Art, Film and Photography Galleries guide",
      "publisher": "Imperial War Museums",
      "url": "https://www.iwm.org.uk/sites/default/files/files/2024-04/blavatnik_art_film_and_photography_galleries_large_print_guide.pdf#page=93",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. PDF p. 93, ART 4032, A Shell Forge at a National Projectile Factory, Hackney Marshes, London, 1918. The artist and image entries describe the changing color of cooling shells, drying paint and Airy’s account of her burned shoes.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh144.ref4",
      "title": "1915: Early trench battles · National Army Museum",
      "publisher": "National Army Museum",
      "url": "https://www.nam.ac.uk/explore/1915-early-trench-battles",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. ‘Neuve Chapelle’, ‘No breakthrough’ and ‘Shell and political crisis’ give the first day’s capture, late orders and reinforcements, German counterattack, three-day losses, the commander’s explanation and creation of the munitions post."
    },
    {
      "id": "source.wh144.ref5",
      "title": "Unloading supplies at a French port, 1917 · National Army Museum",
      "publisher": "National Army Museum",
      "url": "https://collection.nam.ac.uk/detail.php?acc=1978-11-157-4-42",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Catalogue entry NAM 1978-11-157-4-42 describes moving ammunition and food from Channel ports by rail, horse and motor transport to units at the front."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh144.read",
      "lessonId": "lesson.world-war-one.global-industrial-war",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did soldiers use words like black pepper in letters home?",
      "hint": "Look again at “Who read the mail”.",
      "explanation": "Writing in code gave soldiers a way to try to get news past a censor.",
      "options": [
        {
          "label": "They wanted to describe the food they were eating in camp.",
          "feedback": "Look again at “Who read the mail”. Who might read the letter before the family did?",
          "id": "option.wh144.choice3"
        },
        {
          "label": "They wanted to talk about troops without writing their names openly.",
          "feedback": "Writing in code gave soldiers a way to try to get news past a censor.",
          "id": "option.wh144.choice1"
        },
        {
          "label": "They were ordering food from the factories that supplied their guns.",
          "feedback": "Look again at “Who read the mail”. Who might read the letter before the family did?",
          "id": "option.wh144.choice2"
        }
      ],
      "bestOptionId": "option.wh144.choice1"
    },
    {
      "id": "prompt.wh144.apply",
      "lessonId": "lesson.world-war-one.global-industrial-war",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine an army has plenty of soldiers but ships stop bringing supplies. Why might even holding a trench become difficult?",
      "hint": "Look again at “Life in the trenches”. Think of what the soldiers used up each day.",
      "explanation": "Without regular food and ammunition the soldiers could go hungry or run out of ways to defend the trench."
    }
  ],
  "cards": [
    {
      "id": "card.wh144.story",
      "title": "The censors’ weekly reports",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1914,
        "endYear": 1918,
        "display": "1914–1918 CE",
        "approximate": false
      },
      "place": "India, France and Britain",
      "significance": "The officials who watched Indian soldiers’ mail also preserved some of their words.",
      "revealTitle": "The censors’ weekly reports",
      "revealBody": "At the Indian Base Post Office in France, a team checked letters for clues to how the men were feeling. Each week the team sent in a report with translated passages. Historians can still read those passages, though officials chose which voices to include.",
      "depictionLabel": "Reconstruction · The censors’ weekly reports",
      "facts": [
        "Captain Evelyn Berkeley Howell, once an Urdu translator, led the team.",
        "A weekly report included extracts from 40 to 90 letters.",
        "The censorship records fill about 4,000 pages.",
        "Most of the original letters have probably been lost."
      ],
      "lessonIds": [
        "lesson.world-war-one.global-industrial-war"
      ],
      "sourceIds": [
        "source.wh144.ref2",
        "source.wh144.ref1",
        "source.wh144.ref4",
        "source.wh144.ref5",
        "source.wh144.ref3"
      ],
      "mediaId": "media.wh144.hero",
      "unlockLessonId": "lesson.world-war-one.global-industrial-war",
      "recallPrompt": "If a family’s letter disappeared, how could a piece of it still survive in English?"
    }
  ],
  "media": [
    {
      "id": "media.wh144.hero",
      "locator": mediaLocator('media.wh144.hero'),
      "alt": "An Indian soldier in a khaki turban bends over a letter on a wooden crate. Rain beads on his coat as a horse-drawn wagon passes outside.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The censors’ weekly reports",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh144.ref2"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/world-war-one-global-industrial-war.md#image-lifecycle"
    }
  ]
};
