import type { AuthoredContentModule } from '../assemble';

export const wh155Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.world-war-two.science-production-and-home-fronts",
      "status": "draft",
      "legacyAliases": [],
      "title": "Science, Production, and Home Fronts",
      "masthead": "1939–1945 CE",
      "place": "Brooklyn, Britain and Germany",
      "chronology": {
        "startYear": 1939,
        "endYear": 1945,
        "display": "1939–1945 CE",
        "approximate": false
      },
      "significance": "How do you turn a discovery into enough medicine for an army?",
      "learningOutcome": "War made governments organize factories and research on a vast scale. The people who did that work had very different choices.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh155.story1",
          "heading": "An ice factory in Brooklyn",
          "purpose": "In September 1943 a drug company in New York bought an old ice factory.",
          "modules": [
            {
              "id": "module.wh155.story1",
              "type": "prose",
              "body": "In September 1943 a drug company in New York bought an old ice factory. The building came with machinery that could keep things cold. That made it a promising place to tackle a problem facing doctors on battlefields thousands of miles away.",
              "claimIds": [
                "claim.wh155.story1"
              ],
              "sourceIds": [
                "source.wh155.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh155.story2",
          "heading": "A medicine in short supply",
          "purpose": "A soldier could survive a wound and die later when bacteria infected it.",
          "modules": [
            {
              "id": "module.wh155.story2",
              "type": "prose",
              "body": "A soldier could survive a wound and die later when bacteria infected it. Doctors had a new medicine called penicillin that could fight many of those infections. But there was so little of it that knowing how to save a patient and having enough medicine to do it were two very different things.",
              "claimIds": [
                "claim.wh155.story2"
              ],
              "sourceIds": [
                "source.wh155.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh155.story3",
          "heading": "From Brooklyn to Normandy",
          "purpose": "Britain and the United States asked companies for help.",
          "modules": [
            {
              "id": "module.wh155.story3",
              "type": "prose",
              "body": "Britain and the United States asked companies for help. Engineers at Pfizer rebuilt the ice factory around fourteen enormous tanks. The plant opened in March 1944. Three months later, when Allied troops landed in Normandy, France, most of the penicillin they carried ashore came from that one building.",
              "claimIds": [
                "claim.wh155.story3"
              ],
              "sourceIds": [
                "source.wh155.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh155.story4",
          "heading": "A coupon for dinner",
          "purpose": "The war changed the working day at the corner shop, too.",
          "modules": [
            {
              "id": "module.wh155.story4",
              "type": "prose",
              "body": "The war changed the working day at the corner shop, too. In Britain, families carried [[ration books]]. To buy certain foods, a customer needed money and the right coupon. The shopkeeper crossed off the coupon so one person with plenty of money couldn’t buy up everyone else’s share.",
              "claimIds": [
                "claim.wh155.story4"
              ],
              "sourceIds": [
                "source.wh155.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh155.story5",
          "heading": "Prisoners beneath the mountains",
          "purpose": "In Germany, after Allied bombing threatened weapons factories, the Nazis forced concentration camp prisoners to dig vast tunnels in the mountains near Nordhausen.",
          "modules": [
            {
              "id": "module.wh155.story5",
              "type": "prose",
              "body": "In Germany, after Allied bombing threatened weapons factories, the Nazis forced concentration camp prisoners to dig vast tunnels in the mountains near Nordhausen. Prisoners had to work there on weapons too. They had no right to refuse or walk away. A list of what a country produced in wartime can leave out the very people who made it possible.",
              "claimIds": [
                "claim.wh155.story5"
              ],
              "sourceIds": [
                "source.wh155.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh155.think",
          "heading": "Your turn",
          "purpose": "The prisoners were forced to build the underground works. A list of weapons alone would leave out their suffering.",
          "modules": [
            {
              "id": "module.wh155.think1",
              "type": "prompt",
              "promptId": "prompt.wh155.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh155.think2",
              "type": "prompt",
              "promptId": "prompt.wh155.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh155.word1",
          "label": "ration books",
          "kind": "word",
          "primarySectionId": "section.wh155.story4",
          "definition": "A book that gave its owner the right to buy a set share of certain goods.",
          "gloss": "books of coupons for scarce goods",
          "featured": true,
          "claimIds": [
            "claim.wh155.story4"
          ],
          "sourceIds": [
            "source.wh155.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh155.story1",
        "section.wh155.story2",
        "section.wh155.story3",
        "section.wh155.story4",
        "section.wh155.story5",
        "section.wh155.think"
      ],
      "claimIds": [
        "claim.wh155.story1",
        "claim.wh155.story2",
        "claim.wh155.story3",
        "claim.wh155.story4",
        "claim.wh155.story5"
      ],
      "sourceIds": [
        "source.wh155.ref1",
        "source.wh155.ref2",
        "source.wh155.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh155.read",
        "prompt.wh155.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh155.story1",
      "statement": "In September 1943 a drug company in New York bought an old ice factory.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh155.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh155.story2",
      "statement": "A soldier could survive a wound and die later when bacteria infected it.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh155.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh155.story3",
      "statement": "Britain and the United States asked companies for help.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh155.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh155.story4",
      "statement": "The war changed the working day at the corner shop, too.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh155.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh155.story5",
      "statement": "In Germany, after Allied bombing threatened weapons factories, the Nazis forced concentration camp prisoners to dig vast tunnels in the mountains near Nordhausen.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh155.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh155.ref1",
      "title": "Penicillin Production through Deep-tank Fermentation - National Historic Chemical Landmark",
      "publisher": "acs.org",
      "url": "https://www.acs.org/education/whatischemistry/landmarks/penicillin.html",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Opening and industrial scale-up at Pfizer. Explains the manufacturing bottleneck from a commemorative industry history.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh155.ref2",
      "title": "Dora-Mittelbau: Overview | Holocaust Encyclopedia",
      "publisher": "encyclopedia.ushmm.org",
      "url": "https://encyclopedia.ushmm.org/content/en/article/dora-mittelbau-overview",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Camp establishment and underground complex. Documents coercion and facilities. A distinct German case.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh155.ref3",
      "title": "Britain’s home front · ration books",
      "publisher": "www.iwm.org.uk",
      "url": "https://www.iwm.org.uk/sites/default/files/files/2023-10/second_world_war_galleries_large_print.pdf#page=70",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Food rationing from January 1940. Documents the role of the local shop, distinct from the experience of forced labor.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh155.read",
      "lessonId": "lesson.world-war-two.science-production-and-home-fronts",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did the Allies ask companies for help with penicillin?",
      "hint": "Look again at “From Brooklyn to Normandy”. Trace the medicine from the tanks to the soldiers.",
      "explanation": "The factory could make enough medicine for large numbers of wounded soldiers.",
      "options": [
        {
          "label": "The troops needed a factory beside the landing beaches.",
          "feedback": "Look again at “From Brooklyn to Normandy”. Trace the medicine from the tanks to the soldiers.",
          "id": "option.wh155.choice3"
        },
        {
          "label": "Doctors needed much larger supplies of the medicine.",
          "feedback": "The factory could make enough medicine for large numbers of wounded soldiers.",
          "id": "option.wh155.choice1"
        },
        {
          "label": "Doctors needed a way to divide food fairly.",
          "feedback": "Look again at “From Brooklyn to Normandy”. Trace the medicine from the tanks to the soldiers.",
          "id": "option.wh155.choice2"
        }
      ],
      "bestOptionId": "option.wh155.choice1"
    },
    {
      "id": "prompt.wh155.apply",
      "lessonId": "lesson.world-war-two.science-production-and-home-fronts",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A museum has a list of weapons made near Nordhausen. Whose story should it tell beside that list, and why?",
      "hint": "Look again at “Prisoners beneath the mountains”. Think about who dug the tunnels and whether they could leave.",
      "explanation": "The prisoners were forced to build the underground works. A list of weapons alone would leave out their suffering."
    }
  ]
};
