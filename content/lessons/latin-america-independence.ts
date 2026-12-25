import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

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
          "purpose": "Introduce the two commanders whose unexpected alliance brought the war to a close.",
          "modules": [
            {
              "id": "module.wh124.story1",
              "type": "prose",
              "body": "On September 27, 1821, a cheering crowd watched an army enter Mexico City under banners of white, green and red. At its head rode Agustín de Iturbide, an officer who had spent years fighting for the king of Spain.\n\nHis orders had been to crush the rebels led by Vicente Guerrero in southern Mexico. Now Guerrero’s men and Iturbide’s troops belonged to the same army. How had a royal officer come to lead the march for independence?",
              "claimIds": [
                "claim.wh124.story1"
              ],
              "sourceIds": [
                "source.wh124.ref1",
                "source.wh124.ref2",
                "source.wh124.ref5",
                "source.wh124.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh124.story2",
          "heading": "A king loses his throne",
          "purpose": "Connect a crisis in Europe to the experience of governing locally in Spanish America.",
          "modules": [
            {
              "id": "module.wh124.story2",
              "type": "prose",
              "body": "Thirteen years earlier, in 1808, Napoleon forced Spain’s King Ferdinand VII off the throne and put his own brother Joseph in his place. Across the Atlantic, people in Spain’s American colonies faced a problem. Whose orders should they obey?\n\nWealthy families of Spanish descent born in the Americas had long resented the power held by officials born in Spain. Now some joined local councils called juntas. They got a chance to try running things themselves.",
              "claimIds": [
                "claim.wh124.story2"
              ],
              "sourceIds": [
                "source.wh124.ref2",
                "source.wh124.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh124.story3",
          "heading": "A different kind of freedom",
          "purpose": "Show why people who wanted more local power could fear a popular rebellion.",
          "modules": [
            {
              "id": "module.wh124.story3",
              "type": "prose",
              "body": "In 1810, a priest named Miguel Hidalgo called for rebellion in the Mexican town of Dolores. Thousands joined him, many of them Indigenous people or people of mixed ancestry.\n\nAnother priest, José María Morelos, took the fight south. Guerrero joined him there. Morelos wanted to end slavery and abolish the system that ranked people by their ancestry.\n\nSome wealthy families wanted a bigger say in government. They had much more to lose if the rebellion swept away the privileges they enjoyed.",
              "claimIds": [
                "claim.wh124.story3"
              ],
              "sourceIds": [
                "source.wh124.ref1",
                "source.wh124.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh124.story4",
          "heading": "Iturbide’s bargain",
          "purpose": "Explain what former enemies could gain by accepting the Plan of Iguala.",
          "modules": [
            {
              "id": "module.wh124.story4",
              "type": "prose",
              "body": "Iturbide couldn’t defeat Guerrero. In 1821 the two men joined forces behind the Plan of Iguala. The rebels would get independence. Supporters of Spain could still have a monarch, and the Catholic Church would keep its land and special rights.\n\nThe plan even promised that officers could keep their rank. A colonel could change sides and still be a colonel.\n\nAnd who got the crown? In 1822 Iturbide himself became emperor of independent Mexico. After a struggle with Congress, he gave up the throne in 1823. Mexico soon became a [[republic]], a country without a monarch.",
              "claimIds": [
                "claim.wh124.story4"
              ],
              "sourceIds": [
                "source.wh124.ref1",
                "source.wh124.ref2",
                "source.wh124.ref4",
                "source.wh124.ref5"
              ]
            },
            {
              "id": "module.wh124.evidence",
              "type": "knowledge",
              "eyebrow": "Two shoemakers, one vote?",
              "title": "Two shoemakers, one vote?",
              "body": "Imagine two brothers in Gran Colombia. Both are free Colombian men aged 30. Neither owns land or a building. One rents a workshop and runs his own shoe business. The other works for him by the day. Which brother could vote locally? Can Mexico’s promise of equality settle the question?",
              "items": [
                {
                  "label": "Mexico • Plan of Iguala, clause 12",
                  "detail": "In 1821 the plan called all inhabitants citizens. Their ability and character should decide who could hold a job."
                },
                {
                  "label": "Gran Colombia • Article 15",
                  "detail": "Under the 1821 constitution, a married Colombian man or one over 21 could meet the property requirement by owning land or buildings worth at least 100 pesos after debts."
                },
                {
                  "label": "Gran Colombia • Another way to qualify",
                  "detail": "Article 15 also allowed a man to run an independent trade from a house or workshop. Working for someone else as a day laborer or servant did not count."
                },
                {
                  "label": "Gran Colombia • Articles 18 and 34",
                  "detail": "Local voters chose electors. The electors cast votes for the president and members of Congress."
                }
              ],
              "sourceIds": [
                "source.wh124.ref3",
                "source.wh124.ref4"
              ],
              "claimIds": [
                "claim.wh124.clue1",
                "claim.wh124.clue2",
                "claim.wh124.clue3",
                "claim.wh124.clue4",
                "claim.wh124.finding"
              ]
            },
            {
              "id": "module.wh124.finding",
              "type": "prose",
              "body": "Only the brother running the workshop qualifies on these facts. Renting his shop is fine because he runs the business himself. His brother has the same skill but depends on daily wages. The Mexican plan concerns access to jobs in a different country. It can’t tell us who gets a vote in Gran Colombia.",
              "sourceIds": [
                "source.wh124.ref3",
                "source.wh124.ref4"
              ],
              "claimIds": [
                "claim.wh124.clue1",
                "claim.wh124.clue2",
                "claim.wh124.clue3",
                "claim.wh124.clue4",
                "claim.wh124.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh124.story5",
          "heading": "Voting in Gran Colombia",
          "purpose": "Use a public vote to show whose voices a new republic could exclude.",
          "modules": [
            {
              "id": "module.wh124.story5",
              "type": "prose",
              "body": "Farther south, Simón Bolívar and his allies fought to unite much of northern South America in a republic known today as Gran Colombia. Its lawmakers took steps to end slavery gradually. Many people remained enslaved.\n\nImagine standing at a local election under the new rules of 1821. Each voter spoke his choice aloud. He named an elector, someone who would vote for president and other leaders.\n\nOwning enough land gave men a clear path to a vote. Some could qualify by running a workshop of their own. A landless farmworker who depended on daily wages might have to stand by while the man who hired him called out a name.",
              "claimIds": [
                "claim.wh124.story5"
              ],
              "sourceIds": [
                "source.wh124.ref2",
                "source.wh124.ref3"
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
            "source.wh124.ref2",
            "source.wh124.ref4",
            "source.wh124.ref5"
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
        "claim.wh124.story5",
        "claim.wh124.clue1",
        "claim.wh124.clue2",
        "claim.wh124.clue3",
        "claim.wh124.clue4",
        "claim.wh124.finding"
      ],
      "sourceIds": [
        "source.wh124.ref1",
        "source.wh124.ref2",
        "source.wh124.ref5",
        "source.wh124.ref7",
        "source.wh124.ref6",
        "source.wh124.ref4",
        "source.wh124.ref3"
      ],
      "mediaIds": [
        "media.wh124.hero"
      ],
      "promptIds": [
        "prompt.wh124.read",
        "prompt.wh124.apply"
      ],
      "heroMediaId": "media.wh124.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view of Iturbide leading the Army of the Three Guarantees into Mexico City on September 27, 1821."
    }
  ],
  "claims": [
    {
      "id": "claim.wh124.story1",
      "statement": "In 1821 Agustín de Iturbide led an army that included the rebels he had been sent to defeat.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref1",
        "source.wh124.ref2",
        "source.wh124.ref5",
        "source.wh124.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.story2",
      "statement": "Napoleon’s removal of Spain’s king in 1808 gave American-born elites an opening to govern through local councils.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref2",
        "source.wh124.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.story3",
      "statement": "José María Morelos sought to end slavery and the ranking of people by ancestry in Mexico.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref1",
        "source.wh124.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.story4",
      "statement": "The 1821 Plan of Iguala proposed an independent Mexican monarchy that would preserve the privileges of the Catholic clergy.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref1",
        "source.wh124.ref2",
        "source.wh124.ref4",
        "source.wh124.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.story5",
      "statement": "Gran Colombia’s 1821 constitution allowed certain independent workers to qualify as local voters without meeting the property threshold.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref2",
        "source.wh124.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.clue1",
      "statement": "Mexico • Plan of Iguala, clause 12 — In 1821 the plan called all inhabitants citizens. Their ability and character should decide who could hold a job.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref3",
        "source.wh124.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.clue2",
      "statement": "Gran Colombia • Article 15 — Under the 1821 constitution, a married Colombian man or one over 21 could meet the property requirement by owning land or buildings worth at least 100 pesos after debts.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref3",
        "source.wh124.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.clue3",
      "statement": "Gran Colombia • Another way to qualify — Article 15 also allowed a man to run an independent trade from a house or workshop. Working for someone else as a day laborer or servant did not count.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref3",
        "source.wh124.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.clue4",
      "statement": "Gran Colombia • Articles 18 and 34 — Local voters chose electors. The electors cast votes for the president and members of Congress.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref3",
        "source.wh124.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh124.finding",
      "statement": "Only the brother running the workshop qualifies on these facts. Renting his shop is fine because he runs the business himself. His brother has the same skill but depends on daily wages. The Mexican plan concerns access to jobs in a different country. It can’t tell us who gets a vote in Gran Colombia.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh124.ref3",
        "source.wh124.ref4"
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
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Library of Congress, entries on Hidalgo’s indictment, José María Morelos and Agustín de Iturbide. The text dates the revolt to September 1810, records Morelos’s opposition to slavery and racial rank, and traces Iturbide’s change of allegiance and conflict with Congress.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh124.ref2",
      "title": "Ch. 8 Section Summary - World History Volume 2, from 1400 | OpenStax",
      "publisher": "OpenStax",
      "url": "https://openstax.org/books/world-history-volume-2/pages/8-section-summary",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. OpenStax, chapter 8 summary, §§8.1–8.3. American-born elites and local councils, Indigenous and mixed-ancestry rebels, the alliance with Guerrero, the imperial succession, Bolívar’s campaigns and gradual emancipation. Use ref 1 for the revolt’s date and ref 3 for the full voting rules.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh124.ref3",
      "title": "Constitución de la República de Colombia (1821)",
      "publisher": "Constitución de la República de Colombia (1821)",
      "url": "https://www.archivogeneral.gov.co/sites/default/files/exposiciones_patrimonio/ConstitucionesColombia/1821/CONSTITUCION1821.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Archivo General de la Nación de Colombia, articles 4, 6–11, 13 and 15. Local voters had to be Colombian, married or over 21, with real estate worth 100 pesos net or qualifying independent work. Literacy was deferred until 1840 at this level. Articles 18, 21–24 and 34 distinguish publicly naming electors from the electors’ votes for national offices."
    },
    {
      "id": "source.wh124.ref4",
      "title": "Plan de Independencia de la América Septentrional o Plan de Iguala (1821)",
      "publisher": "Plan de Independencia de la América Septentrional o Plan de Iguala (1821)",
      "url": "https://www.congresozac.gob.mx/coz/images/uploads/20221004194418.pdf#page=33",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Legislature of Zacatecas, Constituciones, decretos, bandos, actas 1810–1821, pp. 33–35. Clauses 1–3 and 8 propose Catholicism, independence and a constitutional monarchy. Clauses 12–17 cover citizenship and merit, property, clergy, officials who accept the plan, the new army and continuity of rank."
    },
    {
      "id": "source.wh124.ref5",
      "title": "Aniversario de la “Consumación de la Independencia”",
      "publisher": "Aniversario de la “Consumación de la Independencia”",
      "url": "https://www.gob.mx/cms/uploads/attachment/file/1876/fichas_histor.pdf#page=78",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Mexican government historical notes, entry for 27 September 1821, p. 78. Iturbide’s assignment to defeat Guerrero, resistance in the south, their combined forces and the army’s entry into Mexico City."
    },
    {
      "id": "source.wh124.ref6",
      "title": "A History of Chile, 1808–2002, chapter 2, “Independence, 1808–30”",
      "publisher": "A History of Chile, 1808–2002, chapter 2, “Independence, 1808–30”",
      "url": "https://www.cambridge.org/core/books/abs/history-of-chile-18082002/independence-180830/D8C9F5B6AE53B89923C51783DF55155D",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Simon Collier and William F. Sater, opening paragraphs. In 1808 Napoleon removed Ferdinand VII and installed his brother Joseph. News of the crisis spread to Spanish America."
    },
    {
      "id": "source.wh124.ref7",
      "title": "La bandera mexicana",
      "publisher": "La bandera mexicana",
      "url": "https://inehrm.gob.mx/recursos/Libros/LaBanderaMexicana.pdf#page=17",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Instituto Nacional de Estudios Históricos de las Revoluciones de México, “Bandera del Ejército Trigarante.” Describes the three colors and their meanings, the diagonal bands and gold stars, and Iturbide leading the army into Mexico City."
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
  ],
  "cards": [
    {
      "id": "card.wh124.story",
      "title": "The Plan of Iguala",
      "category": "artifact",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1808,
        "endYear": 1830,
        "display": "c. 1808–1830 CE",
        "approximate": true
      },
      "place": "Mexico and Gran Colombia",
      "significance": "The plan gave royal officers a reason to join the rebels in winning Mexican independence.",
      "revealTitle": "The Plan of Iguala",
      "revealBody": "A colonel could keep his rank. The same plan that called for independence protected the positions of people who had served Spain. Iturbide and Guerrero could build an army together without first agreeing to overturn every part of the old order.",
      "depictionLabel": "Reconstruction · The Plan of Iguala",
      "facts": [
        "The plan proposed a monarch whose powers a constitution would limit.",
        "The Catholic clergy would keep their property and special rights.",
        "Government employees could keep their jobs if they accepted the plan.",
        "The new army’s three guarantees were religion, independence and union."
      ],
      "lessonIds": [
        "lesson.latin-america.independence"
      ],
      "sourceIds": [
        "source.wh124.ref1",
        "source.wh124.ref2",
        "source.wh124.ref5",
        "source.wh124.ref7",
        "source.wh124.ref6",
        "source.wh124.ref4",
        "source.wh124.ref3"
      ],
      "mediaId": "media.wh124.hero",
      "unlockLessonId": "lesson.latin-america.independence",
      "recallPrompt": "What could a colonel keep when he changed sides in Mexico in 1821?"
    }
  ],
  "media": [
    {
      "id": "media.wh124.hero",
      "locator": mediaLocator('media.wh124.hero'),
      "alt": "A mounted officer reaches toward a child holding flowers as troops carry a white, green and red banner through a crowded street.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Plan of Iguala",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh124.ref1",
        "source.wh124.ref2",
        "source.wh124.ref5",
        "source.wh124.ref7"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/latin-america-independence.md#image-lifecycle"
    }
  ]
};
