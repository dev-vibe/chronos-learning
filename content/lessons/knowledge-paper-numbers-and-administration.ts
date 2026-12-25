import type { AuthoredContentModule } from '../assemble';

export const wh52Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.knowledge.paper-numbers-and-administration",
      "status": "draft",
      "legacyAliases": [],
      "title": "Paper, Numbers, and Durable Knowledge",
      "masthead": "c. 100–650 CE",
      "place": "Han China and India",
      "chronology": {
        "startYear": 100,
        "endYear": 650,
        "display": "c. 100–650 CE",
        "approximate": true
      },
      "significance": "How do you send a complicated idea to someone you will never meet?",
      "learningOutcome": "A lighter writing surface helped people copy information. Rules for recording numbers helped people recover its meaning. Each solution had its own history.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh52.story1",
          "heading": "A second life for rags",
          "purpose": "Once a piece of cloth wore so thin that nobody could wear it, it still had something useful in it.",
          "modules": [
            {
              "id": "module.wh52.story1",
              "type": "prose",
              "body": "Once a piece of cloth wore so thin that nobody could wear it, it still had something useful in it. The [[fibers]] that had held the cloth together could help hold together a page. In ancient China, papermakers found ways to turn old rags and plants such as hemp into sheets for writing.",
              "claimIds": [
                "claim.wh52.story1"
              ],
              "sourceIds": [
                "source.wh52.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh52.story2",
          "heading": "Making a lighter page",
          "purpose": "Separate the fibers, stir them into water and lift a thin layer out on a screen.",
          "modules": [
            {
              "id": "module.wh52.story2",
              "type": "prose",
              "body": "Separate the fibers, stir them into water and lift a thin layer out on a screen. As the water drains away, the fibers tangle together. Once dry, the sheet is light enough to carry in a stack. Imagine carrying the same amount of writing on strips of wood.",
              "claimIds": [
                "claim.wh52.story2"
              ],
              "sourceIds": [
                "source.wh52.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh52.story3",
          "heading": "A famous name at court",
          "purpose": "In 105 CE, an official named Cai Lun brought a way of making paper to the attention of the Han court.",
          "modules": [
            {
              "id": "module.wh52.story3",
              "type": "prose",
              "body": "In 105 CE, an official named Cai Lun brought a way of making paper to the attention of the Han court. Most stories about the invention of paper used to begin with him. Then archaeologists found earlier scraps. People had already been trying out ways to make a sheet long before Cai Lun became famous for it.",
              "claimIds": [
                "claim.wh52.story3"
              ],
              "sourceIds": [
                "source.wh52.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh52.story4",
          "heading": "Numbers in a poem",
          "purpose": "In India in 499, a mathematician named Aryabhata faced a different problem.",
          "modules": [
            {
              "id": "module.wh52.story4",
              "type": "prose",
              "body": "In India in 499, a mathematician named Aryabhata faced a different problem. How could he fit enormous numbers into the short verses of a book on mathematics and astronomy? He gave consonants number values. A vowel joined to a consonant told a reader how much to multiply that value by.",
              "claimIds": [
                "claim.wh52.story4"
              ],
              "sourceIds": [
                "source.wh52.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh52.story5",
          "heading": "Learning to read a number",
          "purpose": "You’ve turned thirty into three by moving a mark one place.",
          "modules": [
            {
              "id": "module.wh52.story5",
              "type": "prose",
              "body": "Try moving the 3 in 35 to make 53. You’ve turned thirty into three by moving a mark one place. Aryabhata could change the size of a number by changing a sound. A student who knew his rules could recover a calculation from a few syllables. Even the finest page would be useless to someone who’d never learned the rules.",
              "claimIds": [
                "claim.wh52.story5"
              ],
              "sourceIds": [
                "source.wh52.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh52.think",
          "heading": "Your turn",
          "purpose": "The student could read a very different number and get a different answer to a calculation.",
          "modules": [
            {
              "id": "module.wh52.think1",
              "type": "prompt",
              "promptId": "prompt.wh52.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh52.think2",
              "type": "prompt",
              "promptId": "prompt.wh52.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh52.word1",
          "label": "fibers",
          "kind": "word",
          "primarySectionId": "section.wh52.story1",
          "definition": "Tiny strands that can be spun into thread or tangled together to make paper.",
          "gloss": "thin strands of material",
          "featured": true,
          "claimIds": [
            "claim.wh52.story1"
          ],
          "sourceIds": [
            "source.wh52.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh52.story1",
        "section.wh52.story2",
        "section.wh52.story3",
        "section.wh52.story4",
        "section.wh52.story5",
        "section.wh52.think"
      ],
      "claimIds": [
        "claim.wh52.story1",
        "claim.wh52.story2",
        "claim.wh52.story3",
        "claim.wh52.story4",
        "claim.wh52.story5"
      ],
      "sourceIds": [
        "source.wh52.ref1",
        "source.wh52.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh52.read",
        "prompt.wh52.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh52.story1",
      "statement": "Once a piece of cloth wore so thin that nobody could wear it, it still had something useful in it.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh52.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.story2",
      "statement": "Separate the fibers, stir them into water and lift a thin layer out on a screen.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh52.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.story3",
      "statement": "In 105 CE, an official named Cai Lun brought a way of making paper to the attention of the Han court.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh52.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.story4",
      "statement": "In India in 499, a mathematician named Aryabhata faced a different problem.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh52.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.story5",
      "statement": "You’ve turned thirty into three by moving a mark one place.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh52.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh52.ref1",
      "title": "Paper in Ancient China",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/article/1120/paper-in-ancient-china/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Origins and discussion of Cai Lun, hemp and rags. Archaeological evidence predates the traditional attribution. Specific recipes varied.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh52.ref2",
      "title": "Aryabhata (476 - 550) - Biography - MacTutor History of Mathematics",
      "publisher": "University of St Andrews, MacTutor",
      "url": "https://mathshistory.st-andrews.ac.uk//Biographies/Aryabhata_I/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Aryabhatiya, paragraph on 33 consonants and following discussion. Documents numerical encoding. Knowledge of a zero sign is explicitly an inference.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh52.read",
      "lessonId": "lesson.knowledge.paper-numbers-and-administration",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Aryabhata use different vowels with a consonant?",
      "hint": "Look again at “Numbers in a poem”. Think about how he fit large numbers into a short verse.",
      "explanation": "The vowel told a reader how much to multiply the consonant’s value by.",
      "options": [
        {
          "label": "He could tell readers where a verse ended.",
          "feedback": "Look again at “Numbers in a poem”. Think about how he fit large numbers into a short verse.",
          "id": "option.wh52.choice3"
        },
        {
          "label": "He could change the size of the number it meant.",
          "feedback": "The vowel told a reader how much to multiply the consonant’s value by.",
          "id": "option.wh52.choice1"
        },
        {
          "label": "He could show which syllable to stress.",
          "feedback": "Look again at “Numbers in a poem”. Think about how he fit large numbers into a short verse.",
          "id": "option.wh52.choice2"
        }
      ],
      "bestOptionId": "option.wh52.choice1"
    },
    {
      "id": "prompt.wh52.apply",
      "lessonId": "lesson.knowledge.paper-numbers-and-administration",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine two copies of Aryabhata’s verse differ by just one vowel. Why might the mistake matter to someone studying the stars?",
      "hint": "Look again at “Learning to read a number”. Think about what happens when thirty becomes three.",
      "explanation": "The student could read a very different number and get a different answer to a calculation."
    }
  ]
};
