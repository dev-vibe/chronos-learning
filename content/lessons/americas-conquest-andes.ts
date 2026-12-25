import type { AuthoredContentModule } from '../assemble';

export const wh101Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.americas.conquest-andes",
      "status": "draft",
      "legacyAliases": [],
      "title": "Civil War, Disease, and the Conquest of the Inca Empire",
      "masthead": "c. 1525–1572 CE",
      "place": "Cajamarca, Cusco and Vilcabamba in the Andes",
      "chronology": {
        "startYear": 1525,
        "endYear": 1572,
        "display": "c. 1525–1572 CE",
        "approximate": true
      },
      "significance": "How could a conquest supposedly won in one afternoon still be in doubt years later?",
      "learningOutcome": "An imperial succession struggle opened opportunities for invaders, but different Andean groups made their own alliances and Inca resistance lasted decades.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh101.story1",
          "heading": "The invaders under siege",
          "purpose": "In 1536 an Inca army looked down into Cusco, the capital of the Inca Empire.",
          "modules": [
            {
              "id": "module.wh101.story1",
              "type": "prose",
              "body": "In 1536 an Inca army looked down into Cusco, the capital of the Inca Empire. Spanish invaders held the city. Now they were trapped inside it. Four years earlier those same invaders had captured an Inca ruler in the space of an afternoon. What had they actually conquered?",
              "claimIds": [
                "claim.wh101.story1"
              ],
              "sourceIds": [
                "source.wh101.ref1",
                "source.wh101.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh101.story2",
          "heading": "The emperor falls ill",
          "purpose": "The struggle began before the Spaniards reached the heart of the empire.",
          "modules": [
            {
              "id": "module.wh101.story2",
              "type": "prose",
              "body": "The struggle began before the Spaniards reached the heart of the empire. The emperor Wayna Qhapaq fell ill and died. Some later writers called the disease smallpox. Others described symptoms that are hard to fit together. Whatever the illness, his death left a dangerous problem in a realm stretching thousands of miles along the Andes.",
              "claimIds": [
                "claim.wh101.story2"
              ],
              "sourceIds": [
                "source.wh101.ref1",
                "source.wh101.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh101.story3",
          "heading": "Victory followed by capture",
          "purpose": "Two sons of the emperor fought a civil war over who would rule.",
          "modules": [
            {
              "id": "module.wh101.story3",
              "type": "prose",
              "body": "Two sons of the emperor fought a [[civil war]] over who would rule. Atahualpa's armies defeated his brother's forces. In 1532, soon after that victory, Atahualpa met a small Spanish force led by Francisco Pizarro in the town of Cajamarca. The Spaniards ambushed his party and took him prisoner. They later put him to death.",
              "claimIds": [
                "claim.wh101.story3"
              ],
              "sourceIds": [
                "source.wh101.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh101.story4",
          "heading": "Two sides at Cusco",
          "purpose": "The struggle over who would govern the Andes continued.",
          "modules": [
            {
              "id": "module.wh101.story4",
              "type": "prose",
              "body": "The struggle over who would govern the Andes continued. Manco Inca, another member of the ruling family, gathered an army to retake Cusco. Some Andean groups fought on the other side, helping the Spaniards defend it. Capturing one emperor had given the invaders a tremendous advantage. Holding his capital depended on people who already lived in the Andes.",
              "claimIds": [
                "claim.wh101.story4"
              ],
              "sourceIds": [
                "source.wh101.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh101.story5",
          "heading": "An Inca court survives",
          "purpose": "Manco Inca withdrew into the Vilcabamba region, where an Inca court survived beyond Spanish reach for decades.",
          "modules": [
            {
              "id": "module.wh101.story5",
              "type": "prose",
              "body": "Manco Inca withdrew into the Vilcabamba region, where an Inca court survived beyond Spanish reach for decades. Only in 1572 did the Spaniards take the last ruler there, Túpac Amaru, and execute him. Forty years separated the capture at Cajamarca from the fall of that court. Andean communities had lived through both conquests and would outlast their rulers.",
              "claimIds": [
                "claim.wh101.story5"
              ],
              "sourceIds": [
                "source.wh101.ref3",
                "source.wh101.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh101.think",
          "heading": "Your turn",
          "purpose": "The siege in 1536 or the survival of an Inca court until 1572 shows how long resistance continued.",
          "modules": [
            {
              "id": "module.wh101.think1",
              "type": "prompt",
              "promptId": "prompt.wh101.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh101.think2",
              "type": "prompt",
              "promptId": "prompt.wh101.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh101.word1",
          "label": "civil war",
          "kind": "word",
          "primarySectionId": "section.wh101.story3",
          "definition": "Fighting between groups within the same state, often over who should rule.",
          "gloss": "a war within one country",
          "featured": true,
          "claimIds": [
            "claim.wh101.story3"
          ],
          "sourceIds": [
            "source.wh101.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh101.story1",
        "section.wh101.story2",
        "section.wh101.story3",
        "section.wh101.story4",
        "section.wh101.story5",
        "section.wh101.think"
      ],
      "claimIds": [
        "claim.wh101.story1",
        "claim.wh101.story2",
        "claim.wh101.story3",
        "claim.wh101.story4",
        "claim.wh101.story5"
      ],
      "sourceIds": [
        "source.wh101.ref1",
        "source.wh101.ref2",
        "source.wh101.ref3",
        "source.wh101.ref4"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh101.read",
        "prompt.wh101.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh101.story1",
      "statement": "In 1536 an Inca army looked down into Cusco, the capital of the Inca Empire.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref1",
        "source.wh101.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.story2",
      "statement": "The struggle began before the Spaniards reached the heart of the empire.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref1",
        "source.wh101.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.story3",
      "statement": "Two sons of the emperor fought a civil war over who would rule.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.story4",
      "statement": "The struggle over who would govern the Andes continued.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.story5",
      "statement": "Manco Inca withdrew into the Vilcabamba region, where an Inca court survived beyond Spanish reach for decades.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref3",
        "source.wh101.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh101.ref1",
      "title": "Atahualpa: Last of the Inca Rulers",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/Atahualpa/%26v%3D20221207/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Wayna Qhapaq’s death, civil war and Cajamarca. Conventional account and sequence. Its smallpox attribution is disputed.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh101.ref2",
      "title": "Why Blame Smallpox? The Death of the Inca Huayna Capac and the Demographic Destruction of Ancient Peru (Tawantinsuyu)",
      "publisher": "McCaa and colleagues, University of Minnesota",
      "url": "https://users.pop.umn.edu/~rmccaa/aha2004/whypox.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Table 1 and review of seventeen chroniclers. Contradictory diagnoses. Disagreement does not demonstrate that disease was absent.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh101.ref3",
      "title": "The Siege of Cusco in 1536-7",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/article/2020/the-siege-of-cusco-in-1536-7/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Defenders of Cusco and retreat to Vilcabamba. Andean allies and continued war. Avoid exact army sizes.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh101.ref4",
      "title": "New Spain annotations, Vilcabamba rulers",
      "publisher": "University of Chicago Press",
      "url": "https://press.uchicago.edu/dam/ucp/books/microsites/humboldt/documents/3_1_New_Spain_Annotations.pdf#page=191",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Annotation identifying Sayri Tupac and Tupac Amaru I. Last ruler and 1572 endpoint. Later biographical note.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh101.read",
      "lessonId": "lesson.americas.conquest-andes",
      "kind": "supported-selection",
      "required": true,
      "question": "How did the Spaniards survive the attack on Cusco?",
      "hint": "Look again at “Two sides at Cusco”. Who fought on the Spanish side inside Cusco?",
      "explanation": "Different Andean groups chose different sides. Some helped the Spaniards hold Cusco.",
      "options": [
        {
          "label": "Andean allies helped them defend the city.",
          "feedback": "Different Andean groups chose different sides. Some helped the Spaniards hold Cusco.",
          "id": "option.wh101.choice1"
        },
        {
          "label": "Atahualpa ordered his army to protect them.",
          "feedback": "Look again at “Two sides at Cusco”. Who fought on the Spanish side inside Cusco?",
          "id": "option.wh101.choice2"
        },
        {
          "label": "The last Inca court had fallen before the attack.",
          "feedback": "Look again at “Two sides at Cusco”. Who fought on the Spanish side inside Cusco?",
          "id": "option.wh101.choice3"
        }
      ],
      "bestOptionId": "option.wh101.choice1"
    },
    {
      "id": "prompt.wh101.apply",
      "lessonId": "lesson.americas.conquest-andes",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A book ends the conquest in 1532. What later event would you add to change that ending? Use the story to explain in one or two sentences.",
      "hint": "Look again at “An Inca court survives”. I would add the year… because…",
      "explanation": "The siege in 1536 or the survival of an Inca court until 1572 shows how long resistance continued."
    }
  ]
};
