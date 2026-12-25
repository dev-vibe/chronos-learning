import type { AuthoredContentModule } from '../assemble';

export const wh120Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.haiti.revolution-and-emancipation",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Haitian Revolution and Emancipation",
      "masthead": "1791–1804 CE",
      "place": "Saint-Domingue and independent Haiti",
      "chronology": {
        "startYear": 1791,
        "endYear": 1804,
        "display": "1791–1804 CE",
        "approximate": false
      },
      "significance": "Why did people who had already won freedom fight to create a country?",
      "learningOutcome": "Enslaved people in Saint-Domingue fought their way out of slavery. The danger that France might restore it made independence a way to defend freedom.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh120.story1",
          "heading": "A warning after victory",
          "purpose": "On January 1, 1804, Jean-Jacques Dessalines addressed people who had just defeated a French army in Saint-Domingue.",
          "modules": [
            {
              "id": "module.wh120.story1",
              "type": "prose",
              "body": "On January 1, 1804, Jean-Jacques Dessalines addressed people who had just defeated a French army in Saint-Domingue. Even that victory, he warned, left their freedom in danger. The government in France had voted to [[abolish]] slavery almost ten years earlier. Why would people who had won their freedom take up arms against France?",
              "claimIds": [
                "claim.wh120.story1"
              ],
              "sourceIds": [
                "source.wh120.ref1",
                "source.wh120.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh120.story2",
          "heading": "An uprising in the cane fields",
          "purpose": "In the French colony of Saint-Domingue, on the western part of Hispaniola, immense wealth came from sugar and coffee.",
          "modules": [
            {
              "id": "module.wh120.story2",
              "type": "prose",
              "body": "In the French colony of Saint-Domingue, on the western part of Hispaniola, immense wealth came from sugar and coffee. Enslaved workers produced it. They far outnumbered the people who claimed them as property. In 1791 enslaved people organized and rose up in the north. Plantations burned, and people who had been forced to work together fought together instead.",
              "claimIds": [
                "claim.wh120.story2"
              ],
              "sourceIds": [
                "source.wh120.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh120.story3",
          "heading": "Fighting for France",
          "purpose": "The uprising drew in rival powers.",
          "modules": [
            {
              "id": "module.wh120.story3",
              "type": "prose",
              "body": "The uprising drew in rival powers. Spain ruled the other part of the island, and Britain sent troops. Revolutionary officials in the colony began freeing enslaved people. In 1794 the government in Paris voted to end slavery in the French colonies. Toussaint Louverture, a leader of the struggle, joined the French side and helped drive out foreign forces.",
              "claimIds": [
                "claim.wh120.story3"
              ],
              "sourceIds": [
                "source.wh120.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh120.story4",
          "heading": "Fighting against France",
          "purpose": "Then Napoleon sent an army to bring Saint-Domingue firmly back under French rule.",
          "modules": [
            {
              "id": "module.wh120.story4",
              "type": "prose",
              "body": "Then Napoleon sent an army to bring Saint-Domingue firmly back under French rule. French forces seized Louverture and sent him to France. The danger that France would restore slavery changed everything. Under leaders including Dessalines, the people fighting to keep their freedom defeated the army of the very country Louverture had served.",
              "claimIds": [
                "claim.wh120.story4"
              ],
              "sourceIds": [
                "source.wh120.ref1",
                "source.wh120.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh120.story5",
          "heading": "A country called Haiti",
          "purpose": "Dessalines declared Haiti independent.",
          "modules": [
            {
              "id": "module.wh120.story5",
              "type": "prose",
              "body": "Dessalines declared Haiti independent. A law passed in Paris could be undone in Paris. Now Haitians claimed the right to decide their own future. Abroad, even former allies hesitated. The United States had helped Louverture at times, yet President Thomas Jefferson refused to recognize Haiti as an independent country.",
              "claimIds": [
                "claim.wh120.story5"
              ],
              "sourceIds": [
                "source.wh120.ref1",
                "source.wh120.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh120.think",
          "heading": "Your turn",
          "purpose": "France could change a promise it made. Independence meant Haitians could decide their own laws.",
          "modules": [
            {
              "id": "module.wh120.think1",
              "type": "prompt",
              "promptId": "prompt.wh120.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh120.think2",
              "type": "prompt",
              "promptId": "prompt.wh120.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh120.word1",
          "label": "abolish",
          "kind": "word",
          "primarySectionId": "section.wh120.story1",
          "definition": "To end a practice or institution by law.",
          "gloss": "put an end to",
          "featured": true,
          "claimIds": [
            "claim.wh120.story1"
          ],
          "sourceIds": [
            "source.wh120.ref1",
            "source.wh120.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh120.story1",
        "section.wh120.story2",
        "section.wh120.story3",
        "section.wh120.story4",
        "section.wh120.story5",
        "section.wh120.think"
      ],
      "claimIds": [
        "claim.wh120.story1",
        "claim.wh120.story2",
        "claim.wh120.story3",
        "claim.wh120.story4",
        "claim.wh120.story5"
      ],
      "sourceIds": [
        "source.wh120.ref1",
        "source.wh120.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh120.read",
        "prompt.wh120.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh120.story1",
      "statement": "On January 1, 1804, Jean-Jacques Dessalines addressed people who had just defeated a French army in Saint-Domingue.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh120.ref1",
        "source.wh120.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh120.story2",
      "statement": "In the French colony of Saint-Domingue, on the western part of Hispaniola, immense wealth came from sugar and coffee.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh120.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh120.story3",
      "statement": "The uprising drew in rival powers.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh120.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh120.story4",
      "statement": "Then Napoleon sent an army to bring Saint-Domingue firmly back under French rule.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh120.ref1",
        "source.wh120.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh120.story5",
      "statement": "Dessalines declared Haiti independent.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh120.ref1",
        "source.wh120.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh120.ref1",
      "title": "Milestones in the History of U.S. Foreign Relations - Office of the Historian",
      "publisher": "US Department of State, Office of the Historian",
      "url": "https://history.state.gov/milestones/1784-1800/haitian-rev",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Plantation economy, 1791 uprising and final paragraph on Dessalines. Military alliances and recognition through a US diplomatic lens.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh120.ref2",
      "title": "The Haitian Declaration of Independence (January 1, 1804) - Encyclopedia Virginia",
      "publisher": "Encyclopedia Virginia, translated by Laurent Dubois and John Garrigus",
      "url": "https://encyclopediavirginia.org/primary-documents/the-haitian-declaration-of-independence-january-1-1804/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Declaration, January 1, 1804, opening address, print pp. 177–180. Leadership's case for independence. A public speech cannot speak for all Haitians.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh120.read",
      "lessonId": "lesson.haiti.revolution-and-emancipation",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did fighters who had served France later fight a French army?",
      "hint": "Look again at “Fighting against France”. What could people lose if Napoleon's army won?",
      "explanation": "Serving France had once helped protect freedom. The new expedition threatened to take it away.",
      "options": [
        {
          "label": "They feared France would bring slavery back.",
          "feedback": "Serving France had once helped protect freedom. The new expedition threatened to take it away.",
          "id": "option.wh120.choice1"
        },
        {
          "label": "They wanted Spain to take over the whole island.",
          "feedback": "Look again at “Fighting against France”. What could people lose if Napoleon's army won?",
          "id": "option.wh120.choice2"
        },
        {
          "label": "They believed France had given Haiti independence in 1794.",
          "feedback": "Look again at “Fighting against France”. What could people lose if Napoleon's army won?",
          "id": "option.wh120.choice3"
        }
      ],
      "bestOptionId": "option.wh120.choice1"
    },
    {
      "id": "prompt.wh120.apply",
      "lessonId": "lesson.haiti.revolution-and-emancipation",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Why might another promise of freedom from Paris have fallen short for Dessalines in 1804? Use the story to explain in one or two sentences.",
      "hint": "Look again at “A country called Haiti”. An independent Haiti could…",
      "explanation": "France could change a promise it made. Independence meant Haitians could decide their own laws."
    }
  ]
};
