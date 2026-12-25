import type { AuthoredContentModule } from '../assemble';

export const wh124Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.latin-america.independence",
      "status": "draft",
      "legacyAliases": [],
      "title": "Independence and New States in Latin America",
      "masthead": "c. 1808–1830 CE",
      "place": "Mexico and Gran Colombia",
      "chronology": {
        "startYear": 1808,
        "endYear": 1830,
        "display": "c. 1808–1830 CE",
        "approximate": true
      },
      "significance": "How could people switch sides in a revolution and still keep their power?",
      "learningOutcome": "Spain's crisis let rival groups fight over who would govern. Independence left open who could vote, who could own land and who would be free.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh124.story1",
          "heading": "A soldier changes sides",
          "purpose": "Agustín de Iturbide fought to keep Mexico under the king of Spain.",
          "modules": [
            {
              "id": "module.wh124.story1",
              "type": "prose",
              "body": "Agustín de Iturbide fought to keep Mexico under the king of Spain. Then he helped make Mexico independent. A year later, in 1822, he became its emperor. How could someone who had fought a revolution end up leading it?",
              "claimIds": [
                "claim.wh124.story1"
              ],
              "sourceIds": [
                "source.wh124.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh124.story2",
          "heading": "A king loses his throne",
          "purpose": "In 1808 French troops occupied Spain and Napoleon put his brother on the Spanish throne.",
          "modules": [
            {
              "id": "module.wh124.story2",
              "type": "prose",
              "body": "In 1808 French troops occupied Spain and Napoleon put his brother on the Spanish throne. Across Spain’s American colonies people argued about who could give them orders now. Wealthy families born in the Americas had often watched men from Spain get the best government jobs. Some saw a chance to govern themselves.",
              "claimIds": [
                "claim.wh124.story2"
              ],
              "sourceIds": [
                "source.wh124.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh124.story3",
          "heading": "A different kind of freedom",
          "purpose": "In Mexico the fight grew far beyond those families.",
          "modules": [
            {
              "id": "module.wh124.story3",
              "type": "prose",
              "body": "In Mexico the fight grew far beyond those families. Indigenous people and people of mixed ancestry joined a rebellion that began in 1810. One rebel leader, José María Morelos, wanted to end slavery and the system that gave people different ranks by ancestry. For families whose power depended on those ranks, independence suddenly looked dangerous.",
              "claimIds": [
                "claim.wh124.story3"
              ],
              "sourceIds": [
                "source.wh124.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh124.story4",
          "heading": "Iturbide’s bargain",
          "purpose": "Iturbide’s plan combined independence from Spain with retaining a monarchy.",
          "modules": [
            {
              "id": "module.wh124.story4",
              "type": "prose",
              "body": "Iturbide offered another way out. His plan promised a country free from Spain that would still have a monarch and protect the Catholic Church. People who disagreed about almost everything else could back that bargain. Mexico won independence in 1821. Iturbide’s empire soon fell apart, and Mexico became a [[republic]], where government no longer belonged to a royal family.",
              "claimIds": [
                "claim.wh124.story4"
              ],
              "sourceIds": [
                "source.wh124.ref1",
                "source.wh124.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh124.story5",
          "heading": "Voting in Gran Colombia",
          "purpose": "Farther south, revolutionaries united much of northern South America in a republic called Gran Colombia.",
          "modules": [
            {
              "id": "module.wh124.story5",
              "type": "prose",
              "body": "Farther south, revolutionaries united much of northern South America in a republic called Gran Colombia. They faced another question. Who would get to choose its leaders? Rules about wealth favored men with property, and slavery ended only gradually in the region. Winning a country of your own and winning a voice in its government could be very different battles.",
              "claimIds": [
                "claim.wh124.story5"
              ],
              "sourceIds": [
                "source.wh124.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh124.think",
          "heading": "Your turn",
          "purpose": "Rules favoring property owners could keep him from choosing the new leaders.",
          "modules": [
            {
              "id": "module.wh124.think1",
              "type": "prompt",
              "promptId": "prompt.wh124.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh124.think2",
              "type": "prompt",
              "promptId": "prompt.wh124.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh124.word1",
          "label": "republic",
          "kind": "word",
          "primarySectionId": "section.wh124.story4",
          "definition": "A form of government in which public offices do not belong to a royal family by birth.",
          "gloss": "country without a monarch",
          "featured": true,
          "claimIds": [
            "claim.wh124.story4"
          ],
          "sourceIds": [
            "source.wh124.ref1",
            "source.wh124.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh124.story1",
        "section.wh124.story2",
        "section.wh124.story3",
        "section.wh124.story4",
        "section.wh124.story5",
        "section.wh124.think"
      ],
      "claimIds": [
        "claim.wh124.story1",
        "claim.wh124.story2",
        "claim.wh124.story3",
        "claim.wh124.story4",
        "claim.wh124.story5"
      ],
      "sourceIds": [
        "source.wh124.ref1",
        "source.wh124.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh124.read",
        "prompt.wh124.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh124.story1",
      "statement": "Agustín de Iturbide fought to keep Mexico under the king of Spain.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.story2",
      "statement": "In 1808 French troops occupied Spain and Napoleon put his brother on the Spanish throne.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.story3",
      "statement": "In Mexico the fight grew far beyond those families.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.story4",
      "statement": "Iturbide’s plan combined independence from Spain with retaining a monarchy.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref1",
        "source.wh124.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.story5",
      "statement": "Farther south, revolutionaries united much of northern South America in a republic called Gran Colombia.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh124.ref1",
      "title": "Independence from Spain to President Porfirio Díaz - The Mexican Revolution and the United States | Exhibitions - Library of Congress",
      "publisher": "Library of Congress",
      "url": "https://www.loc.gov/exhibits/mexican-revolution-and-the-united-states/independence-from-spain.html",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. 1810 indictment, Morelos, Iturbide and Plan of Iguala. Mexican documents and political turns, limited on village experiences.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh124.ref2",
      "title": "Ch. 8 Section Summary - World History Volume 2, from 1400 | OpenStax",
      "publisher": "OpenStax",
      "url": "https://openstax.org/books/world-history-volume-2/pages/8-section-summary",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Sections 8.1–8.3, juntas, Iturbide and Congress of Cúcuta. Comparative synthesis. Exclude erroneous Hidalgo chronology.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh124.read",
      "lessonId": "lesson.latin-america.independence",
      "kind": "supported-selection",
      "required": true,
      "question": "Why could former supporters of Spain back Iturbide’s plan?",
      "hint": "Look again at “Iturbide’s bargain”.",
      "explanation": "Iturbide offered a new country that kept a form of rule many powerful people liked.",
      "options": [
        {
          "label": "Mexico could leave Spain and still have a monarch.",
          "feedback": "Iturbide offered a new country that kept a form of rule many powerful people liked.",
          "id": "option.wh124.choice1"
        },
        {
          "label": "Mexico could elect leaders while keeping the Spanish king in charge.",
          "feedback": "Look again at “Iturbide’s bargain”. What parts of the bargain might appeal to different groups?",
          "id": "option.wh124.choice2"
        },
        {
          "label": "Mexico could join the republic of Gran Colombia.",
          "feedback": "Look again at “Iturbide’s bargain”. What parts of the bargain might appeal to different groups?",
          "id": "option.wh124.choice3"
        }
      ],
      "bestOptionId": "option.wh124.choice1"
    },
    {
      "id": "prompt.wh124.apply",
      "lessonId": "lesson.latin-america.independence",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a farmer in Gran Colombia who owns no land. Why might he still be pushing for change after independence?",
      "hint": "Look again at “Voting in Gran Colombia”. Who had the easiest time getting a vote?",
      "explanation": "Rules favoring property owners could keep him from choosing the new leaders."
    }
  ]
};
