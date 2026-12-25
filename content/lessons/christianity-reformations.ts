import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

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
          "purpose": "Weigh two ways a family might spend its last spare coin in 1517.",
          "modules": [
            {
              "id": "module.wh99.story1",
              "type": "prose",
              "body": "Imagine having one coin to spare. A neighbor needs money for bread. But a preacher says your coin could ease the suffering of someone you love who has died. Who gets it?\n\nIn the German lands in 1517, a preacher named Johann Tetzel urged people to give money to the Catholic Church. People heard that their gifts could help souls leave purgatory, where Catholics believed the dead could undergo a painful cleansing before entering heaven.",
              "claimIds": [
                "claim.wh99.story1"
              ],
              "sourceIds": [
                "source.wh99.ref1",
                "source.wh99.ref2",
                "source.wh99.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh99.story2",
          "heading": "A dispute goes to print",
          "purpose": "Find the answer a Wittenberg monk gave to the family’s question and trace how it traveled.",
          "modules": [
            {
              "id": "module.wh99.story2",
              "type": "prose",
              "body": "The Church taught that even after God forgave a sin, some punishment could remain. The Church could grant an [[indulgence]] to reduce or remove that punishment. Martin Luther, a Catholic monk in Wittenberg, feared that buyers might think a payment could take the place of being sorry.\n\nLuther wrote 95 points for debate. His answer to the puzzle of the coin appears at number 43. Giving to the poor or lending to someone in need did more good, he argued, than buying an indulgence.\n\nDid Luther nail his list to a church door? Historians disagree. A copy printed in Nuremberg that same year survives. All 95 points fit on one sheet.",
              "claimIds": [
                "claim.wh99.story2"
              ],
              "sourceIds": [
                "source.wh99.ref1",
                "source.wh99.ref2",
                "source.wh99.ref4",
                "source.wh99.ref6",
                "source.wh99.ref8",
                "source.wh99.ref9"
              ]
            }
          ]
        },
        {
          "id": "section.wh99.story3",
          "heading": "Who could settle the argument",
          "purpose": "Compare two answers to the question of who could settle a disagreement over the Bible.",
          "modules": [
            {
              "id": "module.wh99.story3",
              "type": "prose",
              "body": "Luther sent his list to his archbishop. Printers gave him a much bigger audience. Thousands of copies of his writings circulated across Europe.\n\nAs the debate grew, Luther argued that faith alone brought salvation and that even a pope could be wrong. For Luther, the Bible had the final say. But what if two readers disagreed about a passage? Catholic leaders insisted that the Church had authority to decide what the Bible meant.\n\nIn 1521 the pope excommunicated Luther, cutting him off from the life of the Church. Some German princes embraced his teachings and broke with Rome.",
              "claimIds": [
                "claim.wh99.story3"
              ],
              "sourceIds": [
                "source.wh99.ref1",
                "source.wh99.ref2",
                "source.wh99.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh99.story4",
          "heading": "A choice for princes",
          "purpose": "Work out what a prince’s decision could cost a family in his territory.",
          "modules": [
            {
              "id": "module.wh99.story4",
              "type": "prose",
              "body": "In 1555 the Peace of Augsburg gave princes in the Holy Roman Empire a choice of two churches for their lands. One was Catholic. The other was Lutheran, the Protestant church that grew out of Luther’s teachings. The agreement left other Protestant groups out.\n\nSuppose your prince chose the Lutheran church and your family wanted to keep attending Catholic Mass. You might have to move to a Catholic territory. The agreement even spelled out how families could sell their belongings and settle elsewhere. They might owe taxes before leaving.",
              "claimIds": [
                "claim.wh99.story4"
              ],
              "sourceIds": [
                "source.wh99.ref2",
                "source.wh99.ref5"
              ]
            },
            {
              "id": "module.wh99.evidence",
              "type": "knowledge",
              "eyebrow": "Correct the printer’s headline",
              "title": "Correct the printer’s headline",
              "body": "Imagine a printer has set this headline in type for news from the Council of Trent in 1563.\n\n“Bishops order an end to indulgences”\n\nCompare two parts of the bishops’ decree, retold below. Keep the beginning of the headline. What words would you put after “an end to” so that both parts hold true?",
              "items": [
                {
                  "label": "Page 253 · The Church’s power",
                  "detail": "The Church must continue to grant indulgences. The council condemns anyone who denies that the Church has this power."
                },
                {
                  "label": "Page 254 · The trade",
                  "detail": "The council orders an end to all improper profits from indulgences because the trade has caused so many abuses."
                }
              ],
              "sourceIds": [
                "source.wh99.ref3"
              ],
              "claimIds": [
                "claim.wh99.clue1",
                "claim.wh99.clue2",
                "claim.wh99.finding"
              ]
            },
            {
              "id": "module.wh99.finding",
              "type": "prose",
              "body": "“Bishops order an end to dishonest profits from indulgences” fits both clauses. The first clause rules out abolishing indulgences. The second tells you exactly which part of the trade the bishops wanted to stop. Whether everyone obeyed would take more evidence.",
              "sourceIds": [
                "source.wh99.ref3"
              ],
              "claimIds": [
                "claim.wh99.clue1",
                "claim.wh99.clue2",
                "claim.wh99.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh99.story5",
          "heading": "An unexpected point of agreement",
          "purpose": "Explain how agreement over money could leave Christians divided.",
          "modules": [
            {
              "id": "module.wh99.story5",
              "type": "prose",
              "body": "Think back to that coin. In 1563 Catholic bishops meeting at Trent shared Luther’s concern that people were profiting unfairly from indulgences. They ordered that to stop.\n\nNow take the coin away. Could the Church still grant an indulgence? The bishops said yes. Lutherans still rejected the Church’s claim to have the final word on what the Bible meant. Even if every dishonest sale stopped, that disagreement would remain.\n\nReligious divisions and rivalries over land and power later fueled the Thirty Years’ War. The Peace of Westphalia ended that war in 1648.",
              "claimIds": [
                "claim.wh99.story5"
              ],
              "sourceIds": [
                "source.wh99.ref2",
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
            "source.wh99.ref2",
            "source.wh99.ref4",
            "source.wh99.ref6",
            "source.wh99.ref8",
            "source.wh99.ref9"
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
        "claim.wh99.story5",
        "claim.wh99.clue1",
        "claim.wh99.clue2",
        "claim.wh99.finding"
      ],
      "sourceIds": [
        "source.wh99.ref1",
        "source.wh99.ref2",
        "source.wh99.ref6",
        "source.wh99.ref4",
        "source.wh99.ref8",
        "source.wh99.ref9",
        "source.wh99.ref7",
        "source.wh99.ref5",
        "source.wh99.ref3"
      ],
      "mediaIds": [
        "media.wh99.hero"
      ],
      "promptIds": [
        "prompt.wh99.read",
        "prompt.wh99.apply"
      ],
      "heroMediaId": "media.wh99.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined Nuremberg printshop in 1517. A worker checks a fresh copy of Luther’s Ninety-Five Theses."
    }
  ],
  "claims": [
    {
      "id": "claim.wh99.story1",
      "statement": "Johann Tetzel promoted indulgences in the German lands as a way to help souls in purgatory.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh99.ref1",
        "source.wh99.ref2",
        "source.wh99.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh99.story2",
      "statement": "A printer in Nuremberg published all ninety-five of Luther’s theses on a single sheet in 1517.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh99.ref1",
        "source.wh99.ref2",
        "source.wh99.ref4",
        "source.wh99.ref6",
        "source.wh99.ref8",
        "source.wh99.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh99.story3",
      "statement": "Luther taught that Scripture alone was the final authority for Christian belief.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh99.ref1",
        "source.wh99.ref2",
        "source.wh99.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh99.story4",
      "statement": "The Peace of Augsburg allowed territorial princes to choose Catholicism or Lutheranism for their lands in 1555.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh99.ref2",
        "source.wh99.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh99.story5",
      "statement": "The Council of Trent condemned improper profits from indulgences in 1563 while affirming the Church’s power to grant them.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh99.ref2",
        "source.wh99.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh99.clue1",
      "statement": "Page 253 · The Church’s power — The Church must continue to grant indulgences. The council condemns anyone who denies that the Church has this power.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh99.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh99.clue2",
      "statement": "Page 254 · The trade — The council orders an end to all improper profits from indulgences because the trade has caused so many abuses.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh99.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh99.finding",
      "statement": "“Bishops order an end to dishonest profits from indulgences” fits both clauses. The first clause rules out abolishing indulgences. The second tells you exactly which part of the trade the bishops wanted to stop. Whether everyone obeyed would take more evidence.",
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
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Library of Congress, opening discussion and “When the Coin in the Coffer Rings.” Identifies Luther’s post, Tetzel’s appeal, the invitation to debate and the copy sent to Albrecht of Mainz. The illustration dates to 1830.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh99.ref2",
      "title": "5.1 The Protestant Reformation",
      "publisher": "OpenStax, World History II",
      "url": "https://openstax.org/books/world-history-volume-2/pages/5-1-the-protestant-reformation",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. “The Origins of the Protestant Reformation” and “In Their Own Words,” especially theses 35, 36, 41 and 43, support the dilemma, repentance and help to neighbors. The following passages cover excommunication, faith, Scripture and print. “Calvinists, Anabaptists, and Anglicans” covers the princes and Augsburg. Final paragraphs describe rivalries in the Thirty Years’ War and its end.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh99.ref3",
      "title": "Council of Trent, Twenty-Fifth Session",
      "publisher": "Council of Trent via University of Washington",
      "url": "https://courses.washington.edu/hsteu402/Trent%20decrees.pdf#page=10",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. December 4, 1563, printed pp. 253–254, PDF p. 10. Compare the first paragraph retaining indulgences and defending the power to grant them with the order against financial abuses across the page break. The text establishes instructions, not their enforcement.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh99.ref4",
      "title": "University of Arizona Libraries — 95 Theses Against Indulgences",
      "publisher": "University of Arizona Libraries — 95 Theses Against Indulgences",
      "url": "https://exhibits.lib.arizona.edu/items/show/1372",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Berlin State Library copy, catalog fields for publisher, date and language. Hieronymus Höltzel, Nuremberg, 1517, Latin."
    },
    {
      "id": "source.wh99.ref5",
      "title": "German History Intersections — Ius emigrandi of the Religious Peace of Augsburg (1555)",
      "publisher": "German History Intersections — Ius emigrandi of the Religious Peace of Augsburg (1555)",
      "url": "https://germanhistory-intersections.org/en/migration/ghis:document-58",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Abstract and §24 explain the two recognized confessions, family emigration, property sales and outstanding taxes. Serfs faced further restrictions."
    },
    {
      "id": "source.wh99.ref6",
      "title": "Catechism of the Catholic Church — X. Indulgences",
      "publisher": "Catechism of the Catholic Church — X. Indulgences",
      "url": "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_two/article_4/x_indulgences.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Paragraphs 1471–1473 explain punishment after forgiveness, partial or full remission and application to the dead. Used for terminology, not evidence of a particular sales pitch."
    },
    {
      "id": "source.wh99.ref7",
      "title": "Hanover Historical Texts Project — Council of Trent, selected decrees",
      "publisher": "Hanover Historical Texts Project — Council of Trent, selected decrees",
      "url": "https://history.hanover.edu/courses/excerpts/161trent.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Fourth Session, paragraph [2] on interpretation reserves judgment on the meaning of Scripture in matters of faith and morals to the Church."
    },
    {
      "id": "source.wh99.ref8",
      "title": "Geheimes Staatsarchiv Preußischer Kulturbesitz — Der Thesendruck im kurfürstlichen Archiv",
      "publisher": "Geheimes Staatsarchiv Preußischer Kulturbesitz — Der Thesendruck im kurfürstlichen Archiv",
      "url": "https://gsta.preussischer-kulturbesitz.de/ueber-uns/newsroom/dossiers/reformation/der-kurfuerstlichen-thesendruck.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Mathis Leibetseder, opening historical discussion after the byline, contrasts scholarly positions on whether the theses were posted on church doors. Used for the posting debate only."
    },
    {
      "id": "source.wh99.ref9",
      "title": "UNESCO Memory of the World — A single-leaf print of the Ninety-Five Theses",
      "publisher": "UNESCO Memory of the World — A single-leaf print of the Ninety-Five Theses",
      "url": "https://artsandculture.google.com/asset/a-single-leaf-print-of-the-ninety-five-theses-page-3-martin-luther/BgGdC7jv751mLQ?hl=en",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Object description of the Berlin State Library item identifies the single-sheet Nuremberg edition printed before the end of 1517. The date refers to the early printing described, not the later reproduction."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh99.read",
      "lessonId": "lesson.christianity.reformations",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did divisions remain after the bishops condemned dishonest sales?",
      "hint": "Look again at “Who could settle the argument”.",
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
  ],
  "cards": [
    {
      "id": "card.wh99.story",
      "title": "The Ninety-Five Theses",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1517,
        "endYear": 1648,
        "display": "1517–1648 CE",
        "approximate": false
      },
      "place": "Wittenberg, Augsburg and Trent",
      "significance": "Printing carried Luther’s arguments about money and faith far beyond the university where he taught.",
      "revealTitle": "The Ninety-Five Theses",
      "revealBody": "Look for number 43. Luther ranked helping someone in need above buying an indulgence. A printer could put that challenge into many hands at once.",
      "depictionLabel": "Reconstruction · The Ninety-Five Theses",
      "facts": [
        "Luther taught theology at Wittenberg University.",
        "He sent a copy of the theses to Archbishop Albrecht of Mainz.",
        "The Nuremberg printer Hieronymus Höltzel printed the list in Latin.",
        "All 95 points fit on a single sheet in that edition."
      ],
      "lessonIds": [
        "lesson.christianity.reformations"
      ],
      "sourceIds": [
        "source.wh99.ref1",
        "source.wh99.ref2",
        "source.wh99.ref6",
        "source.wh99.ref4",
        "source.wh99.ref8",
        "source.wh99.ref9",
        "source.wh99.ref7",
        "source.wh99.ref5",
        "source.wh99.ref3"
      ],
      "mediaId": "media.wh99.hero",
      "unlockLessonId": "lesson.christianity.reformations",
      "recallPrompt": "Which numbered point would you show a reader torn between buying an indulgence and helping a hungry neighbor?"
    }
  ],
  "media": [
    {
      "id": "media.wh99.hero",
      "locator": mediaLocator('media.wh99.hero'),
      "alt": "A printer with ink-stained fingers lifts a sheet toward the window light. A worker operates a wooden press behind him, beside stacks of paper.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Ninety-Five Theses",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh99.ref1",
        "source.wh99.ref2",
        "source.wh99.ref6"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/christianity-reformations.md#image-lifecycle"
    }
  ]
};
