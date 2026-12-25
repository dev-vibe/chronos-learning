import type { AuthoredContentModule } from '../assemble';

export const wh99Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.christianity.reformations",
      "status": "draft",
      "legacyAliases": [],
      "title": "Christian Reformations and Religious Conflict",
      "masthead": "1517–1648 CE",
      "place": "Wittenberg, Augsburg and Trent",
      "chronology": {
        "startYear": 1517,
        "endYear": 1648,
        "display": "1517–1648 CE",
        "approximate": false
      },
      "significance": "How could people agree that something was wrong and still split a church?",
      "learningOutcome": "Printed arguments spread a dispute about salvation and authority, and rulers helped turn competing answers into lasting religious divisions.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh99.story1",
          "heading": "Paying for the dead",
          "purpose": "In the early 1500s, a preacher called Johann Tetzel urged people to give money to the Catholic Church.",
          "modules": [
            {
              "id": "module.wh99.story1",
              "type": "prose",
              "body": "In the early 1500s, a preacher called Johann Tetzel urged people to give money to the Catholic Church. His appeal reached even into the grave. People heard that giving money could help someone they loved spend less time suffering after death. In Wittenberg a monk named Martin Luther began writing down objections.",
              "claimIds": [
                "claim.wh99.story1"
              ],
              "sourceIds": [
                "source.wh99.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh99.story2",
          "heading": "A dispute goes to print",
          "purpose": "The Church taught that it could reduce the punishment left over after a sin was forgiven.",
          "modules": [
            {
              "id": "module.wh99.story2",
              "type": "prose",
              "body": "The Church taught that it could reduce the punishment left over after a sin was forgiven. That reduction was called an [[indulgence]]. In 1517 Luther challenged claims made in the sale of indulgences. Famous pictures show him hammering his arguments onto a church door. Whether that happened is disputed. What certainly carried his words far beyond Wittenberg was print.",
              "claimIds": [
                "claim.wh99.story2"
              ],
              "sourceIds": [
                "source.wh99.ref1",
                "source.wh99.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh99.story3",
          "heading": "Who could settle the argument",
          "purpose": "Luther came to argue that even a pope could be wrong and that the Bible had the final say.",
          "modules": [
            {
              "id": "module.wh99.story3",
              "type": "prose",
              "body": "Luther came to argue that even a pope could be wrong and that the Bible had the final say. Church leaders insisted the Church had the authority to decide what its teachings meant. Readers could now compare the arguments themselves. Some German princes protected Luther and helped set up churches outside the pope's authority.",
              "claimIds": [
                "claim.wh99.story3"
              ],
              "sourceIds": [
                "source.wh99.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh99.story4",
          "heading": "A choice for princes",
          "purpose": "After years of fighting, a peace made at Augsburg in 1555 gave rulers in the Holy Roman Empire a choice between Catholic and Lutheran worship for their lands.",
          "modules": [
            {
              "id": "module.wh99.story4",
              "type": "prose",
              "body": "After years of fighting, a peace made at Augsburg in 1555 gave rulers in the Holy Roman Empire a choice between Catholic and Lutheran worship for their lands. A family whose faith differed from its ruler's might have to move to worship as it wished. Other Protestant groups had no place in the deal.",
              "claimIds": [
                "claim.wh99.story4"
              ],
              "sourceIds": [
                "source.wh99.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh99.story5",
          "heading": "An unexpected point of agreement",
          "purpose": "In 1563 Catholic bishops meeting at Trent condemned making improper profits from indulgences.",
          "modules": [
            {
              "id": "module.wh99.story5",
              "type": "prose",
              "body": "In 1563 Catholic bishops meeting at Trent condemned making improper profits from indulgences. On that point they shared a concern with the monk who had started the argument. They also insisted that the Church had the power to grant indulgences. By then even an end to every dishonest sale would have left Christians divided over who could decide.",
              "claimIds": [
                "claim.wh99.story5"
              ],
              "sourceIds": [
                "source.wh99.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh99.think",
          "heading": "Your turn",
          "purpose": "The prince could choose for his lands. The family might have to move to a Catholic territory.",
          "modules": [
            {
              "id": "module.wh99.think1",
              "type": "prompt",
              "promptId": "prompt.wh99.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh99.think2",
              "type": "prompt",
              "promptId": "prompt.wh99.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh99.word1",
          "label": "indulgence",
          "kind": "word",
          "primarySectionId": "section.wh99.story2",
          "definition": "In Catholic teaching, a release from some or all of the punishment still due for sins already forgiven.",
          "gloss": "a reduction in punishment",
          "featured": true,
          "claimIds": [
            "claim.wh99.story2"
          ],
          "sourceIds": [
            "source.wh99.ref1",
            "source.wh99.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh99.story1",
        "section.wh99.story2",
        "section.wh99.story3",
        "section.wh99.story4",
        "section.wh99.story5",
        "section.wh99.think"
      ],
      "claimIds": [
        "claim.wh99.story1",
        "claim.wh99.story2",
        "claim.wh99.story3",
        "claim.wh99.story4",
        "claim.wh99.story5"
      ],
      "sourceIds": [
        "source.wh99.ref1",
        "source.wh99.ref2",
        "source.wh99.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh99.read",
        "prompt.wh99.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh99.story1",
      "statement": "In the early 1500s, a preacher called Johann Tetzel urged people to give money to the Catholic Church.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh99.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh99.story2",
      "statement": "The Church taught that it could reduce the punishment left over after a sin was forgiven.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh99.ref1",
        "source.wh99.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh99.story3",
      "statement": "Luther came to argue that even a pope could be wrong and that the Bible had the final say.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh99.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh99.story4",
      "statement": "After years of fighting, a peace made at Augsburg in 1555 gave rulers in the Holy Roman Empire a choice between Catholic and Lutheran worship for their lands.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh99.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh99.story5",
      "statement": "In 1563 Catholic bishops meeting at Trent condemned making improper profits from indulgences.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh99.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh99.ref1",
      "title": "Research Guides: Martin Luther as Priest, Heretic and Outlaw: Luther the Priest",
      "publisher": "Library of Congress",
      "url": "https://guides.loc.gov/martin-luther-priest-heretic-outlaw/luther-the-priest",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Caption on depictions of the posting. How visual tradition shaped the event. A depiction cannot establish the action.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh99.ref2",
      "title": "5.1 The Protestant Reformation",
      "publisher": "OpenStax, World History II",
      "url": "https://openstax.org/books/world-history-volume-2/pages/5-1-the-protestant-reformation",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. §5.1 Tetzel, printed writings, princes and Augsburg. Spread of debate and politics. Distinguish sellers’ appeals from formal teaching.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh99.ref3",
      "title": "Council of Trent, Twenty-Fifth Session",
      "publisher": "Council of Trent via University of Washington",
      "url": "https://courses.washington.edu/hsteu402/Trent%20decrees.pdf#page=10",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Session XXV, Decree Concerning Indulgences, December 1563. The council’s own distinction between power and abuse. Decree alone cannot show enforcement.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh99.read",
      "lessonId": "lesson.christianity.reformations",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did divisions remain after the bishops condemned dishonest sales?",
      "hint": "Look again at “Who could settle the argument”. Who had the final say for Luther and for Catholic leaders?",
      "explanation": "Even agreement about money left a dispute about the power of the Church.",
      "options": [
        {
          "label": "Christians still disagreed about who could decide what the Bible meant.",
          "feedback": "Even agreement about money left a dispute about the power of the Church.",
          "id": "option.wh99.choice1"
        },
        {
          "label": "The bishops agreed to let Luther lead the Catholic Church.",
          "feedback": "Look again at “Who could settle the argument”. Who had the final say for Luther and for Catholic leaders?",
          "id": "option.wh99.choice2"
        },
        {
          "label": "Princes had agreed to let each family choose its own church.",
          "feedback": "Look again at “Who could settle the argument”. Who had the final say for Luther and for Catholic leaders?",
          "id": "option.wh99.choice3"
        }
      ],
      "bestOptionId": "option.wh99.choice1"
    },
    {
      "id": "prompt.wh99.apply",
      "lessonId": "lesson.christianity.reformations",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A prince at Augsburg chose the Lutheran church. What choice might that leave a Catholic family living there? Use the story to explain in one or two sentences.",
      "hint": "Look again at “A choice for princes”. To worship as they wished, the family might…",
      "explanation": "The prince could choose for his lands. The family might have to move to a Catholic territory."
    }
  ]
};
