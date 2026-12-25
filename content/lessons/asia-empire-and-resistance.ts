import type { AuthoredContentModule } from '../assemble';

export const wh140Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.asia.empire-and-resistance",
      "status": "draft",
      "legacyAliases": [],
      "title": "Asian Empires, Reform, and Resistance",
      "masthead": "c. 1880–1914 CE",
      "place": "Manila, northern China and Bengal",
      "chronology": {
        "startYear": 1880,
        "endYear": 1914,
        "display": "c. 1880–1914 CE",
        "approximate": true
      },
      "significance": "When an empire held the power, what could people do besides ask it to change?",
      "learningOutcome": "Imperial pressure could push people toward very different strategies. Some organized for independence, some used their buying power and some tried to change the state from inside.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh140.story1",
          "heading": "An arrest in Manila",
          "purpose": "In 1892 Andrés Bonifacio joined a new league in Manila.",
          "modules": [
            {
              "id": "module.wh140.story1",
              "type": "prose",
              "body": "In 1892 Andrés Bonifacio joined a new league in Manila. Its founder, José Rizal, wanted to improve life in the Philippines under Spanish rule. Within days, Spanish authorities arrested Rizal. Bonifacio faced a question that people in several parts of Asia were asking. What could you do when the people in charge refused to listen?",
              "claimIds": [
                "claim.wh140.story1"
              ],
              "sourceIds": [
                "source.wh140.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh140.story2",
          "heading": "A society in secret",
          "purpose": "Bonifacio helped start a secret society called the Katipunan.",
          "modules": [
            {
              "id": "module.wh140.story2",
              "type": "prose",
              "body": "Bonifacio helped start a secret society called the Katipunan. Its members wanted to break free from Spain and were willing to fight for it. Keeping membership secret could protect organizers while they brought more people into the movement. After Rizal’s arrest, some organizers began meeting in secret.",
              "claimIds": [
                "claim.wh140.story2"
              ],
              "sourceIds": [
                "source.wh140.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh140.story3",
          "heading": "An emperor orders change",
          "purpose": "In China the rulers themselves had to decide how to respond to foreign power.",
          "modules": [
            {
              "id": "module.wh140.story3",
              "type": "prose",
              "body": "In China the rulers themselves had to decide how to respond to foreign power. After an uprising known as the Boxer movement, foreign armies intervened and occupied Beijing. In 1901 the Qing court issued an order calling for reforms. To persuade officials who respected ancient teachings, the court argued that old principles could guide people in trying new ways to govern.",
              "claimIds": [
                "claim.wh140.story3"
              ],
              "sourceIds": [
                "source.wh140.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh140.story4",
          "heading": "A purchase becomes a protest",
          "purpose": "In British India, the government divided the province of Bengal in 1905.",
          "modules": [
            {
              "id": "module.wh140.story4",
              "type": "prose",
              "body": "In British India, the government divided the province of Bengal in 1905. Opponents looked for a way to make Britain feel the cost of ignoring them. They called for a [[boycott]] of imported goods. Buyers could refuse British cloth and choose cloth made closer to home. Even people without a government post could take part.",
              "claimIds": [
                "claim.wh140.story4"
              ],
              "sourceIds": [
                "source.wh140.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh140.story5",
          "heading": "Neighbors who disagreed",
          "purpose": "Some Bengalis welcomed the new province in the east.",
          "modules": [
            {
              "id": "module.wh140.story5",
              "type": "prose",
              "body": "Some Bengalis welcomed the new province in the east. They hoped it would bring government attention and opportunities closer to their towns. For a boycott to work, people had to agree on what they wanted to change. Even neighbors who shared the same streets could look at the new boundary and see different futures.",
              "claimIds": [
                "claim.wh140.story5"
              ],
              "sourceIds": [
                "source.wh140.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh140.think",
          "heading": "Your turn",
          "purpose": "A successful boycott might reverse the division that I hoped would help my town.",
          "modules": [
            {
              "id": "module.wh140.think1",
              "type": "prompt",
              "promptId": "prompt.wh140.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh140.think2",
              "type": "prompt",
              "promptId": "prompt.wh140.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh140.word1",
          "label": "boycott",
          "kind": "word",
          "primarySectionId": "section.wh140.story4",
          "definition": "People agree to stop buying certain goods to put pressure on those who sell them or make decisions.",
          "gloss": "organized refusal to buy",
          "featured": true,
          "claimIds": [
            "claim.wh140.story4"
          ],
          "sourceIds": [
            "source.wh140.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh140.story1",
        "section.wh140.story2",
        "section.wh140.story3",
        "section.wh140.story4",
        "section.wh140.story5",
        "section.wh140.think"
      ],
      "claimIds": [
        "claim.wh140.story1",
        "claim.wh140.story2",
        "claim.wh140.story3",
        "claim.wh140.story4",
        "claim.wh140.story5"
      ],
      "sourceIds": [
        "source.wh140.ref1",
        "source.wh140.ref2",
        "source.wh140.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh140.read",
        "prompt.wh140.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh140.story1",
      "statement": "In 1892 Andrés Bonifacio joined a new league in Manila.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh140.story2",
      "statement": "Bonifacio helped start a secret society called the Katipunan.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh140.story3",
      "statement": "In China the rulers themselves had to decide how to respond to foreign power.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh140.story4",
      "statement": "In British India, the government divided the province of Bengal in 1905.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh140.story5",
      "statement": "Some Bengalis welcomed the new province in the east.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh140.ref1",
      "title": "Andrés Bonifacio, World of 1898",
      "publisher": "Library of Congress",
      "url": "https://guides.loc.gov/world-of-1898/andres-bonifacio",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Bonifacio, Liga Filipina and July 1892. Organizing choices after arrest. Biographical account.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh140.ref2",
      "title": "Reform Edict of the Qing Imperial Government (January 29, 1901)",
      "publisher": "Columbia University, Asia for Educators",
      "url": "https://afe.easia.columbia.edu/main_pop/ps/ps_china-qing-reform-edict-1901.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Reform edict of January 29, 1901, opening appeal to the classics. Court rationale after intervention. Declared intention.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh140.ref3",
      "title": "Partition of Bengal, 1905 - Banglapedia",
      "publisher": "Banglapedia, Asiatic Society of Bangladesh",
      "url": "https://en.banglapedia.org/index.php?title=Partition_of_Bengal%2C_1905",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Swadeshi and Boycott and discussion of Muslim responses. Competing regional interests. Avoid treating a religious community as unanimous.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh140.read",
      "lessonId": "lesson.asia.empire-and-resistance",
      "kind": "supported-selection",
      "required": true,
      "question": "How could a shopper join the campaign against dividing Bengal?",
      "hint": "Look again at “A purchase becomes a protest”. Which customers did British sellers stand to lose?",
      "explanation": "By refusing imports, buyers could put pressure on businesses that sold British goods.",
      "options": [
        {
          "label": "Choose locally made cloth instead of British imports.",
          "feedback": "By refusing imports, buyers could put pressure on businesses that sold British goods.",
          "id": "option.wh140.choice1"
        },
        {
          "label": "Buy imported cloth from a different British shop.",
          "feedback": "Look again at “A purchase becomes a protest”. Which customers did British sellers stand to lose?",
          "id": "option.wh140.choice2"
        },
        {
          "label": "Move to a town inside the new eastern province.",
          "feedback": "Look again at “A purchase becomes a protest”. Which customers did British sellers stand to lose?",
          "id": "option.wh140.choice3"
        }
      ],
      "bestOptionId": "option.wh140.choice1"
    },
    {
      "id": "prompt.wh140.apply",
      "lessonId": "lesson.asia.empire-and-resistance",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you welcome the new province because government jobs might come to your town. Why might a neighbor struggle to get you to join the boycott?",
      "hint": "Look again at “Neighbors who disagreed”. Think about the change the boycott was meant to undo.",
      "explanation": "A successful boycott might reverse the division that I hoped would help my town."
    }
  ]
};
