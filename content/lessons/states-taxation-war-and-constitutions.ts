import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh107Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.states.taxation-war-and-constitutions",
      "status": "draft",
      "legacyAliases": [],
      "title": "Taxation, War, and Constitutional States",
      "masthead": "c. 1600–1750 CE",
      "place": "England and the kingdoms of Charles I",
      "chronology": {
        "startYear": 1600,
        "endYear": 1750,
        "display": "c. 1600–1750 CE",
        "approximate": true
      },
      "significance": "Could a king collect money for defense after Parliament said no?",
      "learningOutcome": "Paying for war forced English rulers to bargain over taxes and helped Parliament secure the power to authorize them.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh107.story1",
          "heading": "An inland bill for ships",
          "purpose": "Introduce the question of royal authority through one landowner’s unpaid bill.",
          "modules": [
            {
              "id": "module.wh107.story1",
              "type": "prose",
              "body": "Twelve judges, one unpaid bill. In November 1637, lawyers for John Hampden went to court over twenty shillings in ship money. The money was meant to help guard England’s coast. Hampden’s land was in Buckinghamshire, a county without a single seaport.\n\nHampden was wealthy enough to pay. He had also served in Parliament, the assembly that voted on taxes. If he paid whenever King Charles I ordered him to, what good was that vote?",
              "claimIds": [
                "claim.wh107.story1"
              ],
              "sourceIds": [
                "source.wh107.ref2",
                "source.wh107.ref4",
                "source.wh107.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh107.story2",
          "heading": "A king short of cash",
          "purpose": "Show the personal risk of refusing to finance a king’s war.",
          "modules": [
            {
              "id": "module.wh107.story2",
              "type": "prose",
              "body": "Hampden already knew what could happen to someone who refused the king money. Ten years earlier, it had cost him his freedom.\n\nIn the 1620s Charles needed money for wars abroad. When Parliament refused the taxes he wanted, Charles ordered people to lend him money. Imagine being asked for a loan when saying no could land you in prison without a trial. In 1627, Hampden refused. The king had him locked up.",
              "claimIds": [
                "claim.wh107.story2"
              ],
              "sourceIds": [
                "source.wh107.ref1",
                "source.wh107.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh107.story3",
          "heading": "Parliament makes a demand",
          "purpose": "Explain how an old duty to defend the coast reopened the dispute over taxes.",
          "modules": [
            {
              "id": "module.wh107.story3",
              "type": "prose",
              "body": "In 1628 Parliament drew up the Petition of Right. It insisted that the king needed Parliament’s [[consent]] to force people to lend him money or pay a tax. Charles agreed. The next year he sent Parliament home.\n\nHow could Charles pay for a fleet without a vote? He turned to an old custom. In times of danger, coastal communities could be called on to provide ships. Charles argued that paying for those ships was a duty people already owed him. In 1635 he extended the demand inland. The next year he asked again.",
              "claimIds": [
                "claim.wh107.story3"
              ],
              "sourceIds": [
                "source.wh107.ref1",
                "source.wh107.ref2",
                "source.wh107.ref4",
                "source.wh107.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh107.story4",
          "heading": "Hampden loses his case",
          "purpose": "Explain how control over emergencies could give the king a regular income.",
          "modules": [
            {
              "id": "module.wh107.story4",
              "type": "prose",
              "body": "Hampden’s lawyer agreed that the king should decide how to defend England. But England was at peace. Surely Charles had time to call Parliament to ask for money?\n\nIn 1638 seven judges sided with Charles and five with Hampden. The king could decide for himself when danger threatened. That worried members of Parliament. Charles could declare an emergency year after year and collect money without ever calling them back for a vote.\n\nThen war with Scotland forced Charles to ask Parliament for money in 1640. In 1641 an act of Parliament declared both ship money and the judgment against Hampden illegal.",
              "claimIds": [
                "claim.wh107.story4"
              ],
              "sourceIds": [
                "source.wh107.ref2",
                "source.wh107.ref4",
                "source.wh107.ref5",
                "source.wh107.ref6"
              ]
            },
            {
              "id": "module.wh107.evidence",
              "type": "knowledge",
              "eyebrow": "The extra day",
              "title": "The extra day",
              "body": "Imagine a collector brings two bills after 1689. Bill A is a new tax for ships, ordered by the king alone. Bill B continues a tax Parliament approved through Saturday. The collector wants one last payment for Sunday. Which bills can you challenge? Find the words that decide each case.",
              "items": [
                {
                  "label": "The king’s argument, 1637",
                  "detail": "Charles asked whether he could require ships for as long as he thought necessary if the kingdom was in danger. The judges initially told him he could."
                },
                {
                  "label": "The Bill of Rights, 1689",
                  "detail": "Section 4 calls it illegal for the crown to raise money on its own authority “without grant of parliament”. A grant means Parliament’s permission."
                },
                {
                  "label": "The next three words",
                  "detail": "Section 4 goes on to forbid collecting money “for longer time” than Parliament allowed."
                }
              ],
              "sourceIds": [
                "source.wh107.ref3",
                "source.wh107.ref5"
              ],
              "claimIds": [
                "claim.wh107.clue1",
                "claim.wh107.clue2",
                "claim.wh107.clue3",
                "claim.wh107.finding"
              ]
            },
            {
              "id": "module.wh107.finding",
              "type": "prose",
              "body": "Challenge both. Bill A never had a grant. Bill B had one, but it expired on Saturday. Even one more day counts as “longer time”. The king’s own judgment about how long the danger would last could no longer set the deadline.",
              "sourceIds": [
                "source.wh107.ref3",
                "source.wh107.ref5"
              ],
              "claimIds": [
                "claim.wh107.clue1",
                "claim.wh107.clue2",
                "claim.wh107.clue3",
                "claim.wh107.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh107.story5",
          "heading": "A limit on royal taxes",
          "purpose": "Connect Parliament’s power to set an end date with its continuing role in paying for war.",
          "modules": [
            {
              "id": "module.wh107.story5",
              "type": "prose",
              "body": "The quarrels went far beyond ships. Scots resisted changes Charles wanted to make to church services. When a rebellion broke out in Ireland, Charles and Parliament could not agree on who should lead an army to stop it. These conflicts helped push England into civil war in 1642.\n\nNearly fifty years later, England was at war again, this time with France. The Bill of Rights of 1689 gave Parliament a powerful say over the cost. The crown needed Parliament’s approval for a tax. Once the agreed time ran out, the ruler had to ask again.\n\nKing William III kept Parliament meeting almost constantly to pay for the war. Many people paying those taxes still had no vote in choosing its members.",
              "claimIds": [
                "claim.wh107.story5"
              ],
              "sourceIds": [
                "source.wh107.ref1",
                "source.wh107.ref2",
                "source.wh107.ref3",
                "source.wh107.ref7",
                "source.wh107.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh107.think",
          "heading": "Your turn",
          "purpose": "The crown has to get Parliament to approve another year of the tax.",
          "modules": [
            {
              "id": "module.wh107.think1",
              "type": "prompt",
              "promptId": "prompt.wh107.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh107.think2",
              "type": "prompt",
              "promptId": "prompt.wh107.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh107.word1",
          "label": "consent",
          "kind": "word",
          "primarySectionId": "section.wh107.story3",
          "definition": "Agreement to let someone do something. Here Parliament claimed the right to approve or refuse a demand for money.",
          "gloss": "permission given freely",
          "featured": true,
          "claimIds": [
            "claim.wh107.story3"
          ],
          "sourceIds": [
            "source.wh107.ref1",
            "source.wh107.ref2",
            "source.wh107.ref4",
            "source.wh107.ref5"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh107.story1",
        "section.wh107.story2",
        "section.wh107.story3",
        "section.wh107.story4",
        "section.wh107.story5",
        "section.wh107.think"
      ],
      "claimIds": [
        "claim.wh107.story1",
        "claim.wh107.story2",
        "claim.wh107.story3",
        "claim.wh107.story4",
        "claim.wh107.story5",
        "claim.wh107.clue1",
        "claim.wh107.clue2",
        "claim.wh107.clue3",
        "claim.wh107.finding"
      ],
      "sourceIds": [
        "source.wh107.ref2",
        "source.wh107.ref4",
        "source.wh107.ref5",
        "source.wh107.ref1",
        "source.wh107.ref6",
        "source.wh107.ref3",
        "source.wh107.ref7",
        "source.wh107.ref8"
      ],
      "mediaIds": [
        "media.wh107.hero"
      ],
      "promptIds": [
        "prompt.wh107.read",
        "prompt.wh107.apply"
      ],
      "heroMediaId": "media.wh107.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined scene at the 1637 ship money hearing. The demand against John Hampden was for twenty shillings."
    }
  ],
  "claims": [
    {
      "id": "claim.wh107.story1",
      "statement": "In November 1637 John Hampden’s lawyers challenged a demand for twenty shillings in ship money on his Buckinghamshire land.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref2",
        "source.wh107.ref4",
        "source.wh107.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh107.story2",
      "statement": "In 1627 Charles I had Hampden imprisoned for refusing a forced loan.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref1",
        "source.wh107.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh107.story3",
      "statement": "After accepting the Petition of Right in 1628, Charles extended ship money to inland counties in 1635.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref1",
        "source.wh107.ref2",
        "source.wh107.ref4",
        "source.wh107.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh107.story4",
      "statement": "In 1638 seven of the twelve judges upheld the demand for ship money against Hampden.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref2",
        "source.wh107.ref4",
        "source.wh107.ref5",
        "source.wh107.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh107.story5",
      "statement": "Section 4 of England’s Bill of Rights of 1689 forbade the crown to collect a tax beyond the period granted by Parliament.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref1",
        "source.wh107.ref2",
        "source.wh107.ref3",
        "source.wh107.ref7",
        "source.wh107.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh107.clue1",
      "statement": "The king’s argument, 1637 — Charles asked whether he could require ships for as long as he thought necessary if the kingdom was in danger. The judges initially told him he could.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref3",
        "source.wh107.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh107.clue2",
      "statement": "The Bill of Rights, 1689 — Section 4 calls it illegal for the crown to raise money on its own authority “without grant of parliament”. A grant means Parliament’s permission.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref3",
        "source.wh107.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh107.clue3",
      "statement": "The next three words — Section 4 goes on to forbid collecting money “for longer time” than Parliament allowed.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref3",
        "source.wh107.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh107.finding",
      "statement": "Challenge both. Bill A never had a grant. Bill B had one, but it expired on Saturday. Even one more day counts as “longer time”. The king’s own judgment about how long the danger would last could no longer set the deadline.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref3",
        "source.wh107.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh107.ref1",
      "title": "1628 Petition of Right - UK Parliament",
      "publisher": "UK Parliament",
      "url": "https://www.parliament.uk/about/living-heritage/evolutionofparliament/2015-parliament-in-the-making/get-involved1/2015-banners-exhibition/maria-amidu/1628-petition-of-right-gallery/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The two paragraphs below the banner interview cover wartime taxes, imprisonment without trial, the petition, dissolution in 1629 and the causes of war in 1642.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh107.ref2",
      "title": "Civil War People",
      "publisher": "UK National Archives",
      "url": "https://cdn.nationalarchives.gov.uk/documents/education/civil-war-people.pdf#page=3",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Page 3 covers coastal and inland ship money and the 1637 challenge. Pages 8–9 and 13–14 explain the dispute over command of troops for Ireland and Scottish resistance to changes in worship.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh107.ref3",
      "title": "Bill of Rights, 1689, section 4",
      "publisher": "University of Chicago Press, Founders’ Constitution",
      "url": "https://press-pubs.uchicago.edu/founders/documents/a1_7_1s1.html",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The University of Chicago Press transcription of section 4 gives both the parliamentary grant requirement and the limits on the duration and manner of collection.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh107.ref4",
      "title": "Angus Kirk McClellan, Remembering John Hampden — The Record of Hampden-Sydney College, January 2015",
      "publisher": "Angus Kirk McClellan, Remembering John Hampden — The Record of Hampden-Sydney College, January 2015",
      "url": "https://www.hsc.edu/documents/alumni/record/2015Jan.pdf#page=6",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Printed pages 3–7 describe the forced loan, Hampden’s detention, the petition, successive ship writs, St. John’s peacetime argument, the seven-to-five result and the Scottish war. The account is commemorative."
    },
    {
      "id": "source.wh107.ref5",
      "title": "S. R. Gardiner, ed., The Constitutional Documents of the Puritan Revolution, 1625–1660",
      "publisher": "S. R. Gardiner, ed., The Constitutional Documents of the Puritan Revolution, 1625–1660",
      "url": "https://constitution.org/1-History/eng/conpur.htm",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Introduction on ship money, the Petition of Right and documents 20–22 give the royal question, preliminary opinion, November 1637 defense and Berkeley’s discussion of Hampden’s 20s. Document 36, sections I–II, records the majority’s reasoning, the 1641 reversal and cancellation of proceedings."
    },
    {
      "id": "source.wh107.ref6",
      "title": "Roger John Matthews, The Temples of Stowe (c. 1603–1642) and their Extended Family — University of Kent",
      "publisher": "Roger John Matthews, The Temples of Stowe (c. 1603–1642) and their Extended Family — University of Kent",
      "url": "https://kar.kent.ac.uk/106479/1/198matthews2024marfinal.pdf#page=107",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The passage around note 476 on Viscount Saye and Sele distinguishes the 1638 outcome of Hampden’s test case and gives the division of the judges."
    },
    {
      "id": "source.wh107.ref7",
      "title": "The Financial Revolution — UK Parliament",
      "publisher": "The Financial Revolution — UK Parliament",
      "url": "https://www.parliament.uk/about/living-heritage/evolutionofparliament/parliamentaryauthority/revolution/overview/financialrevolution/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening and “Raising money for war” date the war with France and explain how the Commons kept William III dependent on frequent meetings for war funding."
    },
    {
      "id": "source.wh107.ref8",
      "title": "The History of the Parliamentary Franchise — House of Commons Library, Research Paper 13/14",
      "publisher": "The History of the Parliamentary Franchise — House of Commons Library, Research Paper 13/14",
      "url": "https://researchbriefings.files.parliament.uk/documents/RP13-14/RP13-14.pdf#page=10",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. “Ancient voting rights in England” sets out county freehold requirements and the differing qualifications in boroughs, explaining why paying taxes alone conferred no vote."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh107.read",
      "lessonId": "lesson.states.taxation-war-and-constitutions",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did ship money worry members of Parliament?",
      "hint": "Look again at “Hampden loses his case”.",
      "explanation": "If the king could declare an emergency himself, he could keep demanding money without a vote in Parliament.",
      "options": [
        {
          "label": "It let the king raise money year after year without asking them.",
          "feedback": "If the king could declare an emergency himself, he could keep demanding money without a vote in Parliament.",
          "id": "option.wh107.choice1"
        },
        {
          "label": "It let inland towns decide which wars England would fight.",
          "feedback": "Look again at “Hampden loses his case”. Who decided when the country faced danger?",
          "id": "option.wh107.choice2"
        },
        {
          "label": "It forced the king to give every taxpayer a vote.",
          "feedback": "Look again at “Hampden loses his case”. Who decided when the country faced danger?",
          "id": "option.wh107.choice3"
        }
      ],
      "bestOptionId": "option.wh107.choice1"
    },
    {
      "id": "prompt.wh107.apply",
      "lessonId": "lesson.states.taxation-war-and-constitutions",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "After 1689 Parliament grants a tax for three years. What must the crown do to collect it in year four? Use the story to explain in one or two sentences.",
      "hint": "Look again at “A limit on royal taxes”. When the three years end…",
      "explanation": "The crown has to get Parliament to approve another year of the tax."
    }
  ],
  "cards": [
    {
      "id": "card.wh107.story",
      "title": "John Hampden’s twenty shillings",
      "category": "event",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1600,
        "endYear": 1750,
        "display": "c. 1600–1750 CE",
        "approximate": true
      },
      "place": "England and the kingdoms of Charles I",
      "significance": "A dispute over one man’s share of naval costs exposed how the king could raise money without a parliamentary vote.",
      "revealTitle": "John Hampden’s twenty shillings",
      "revealBody": "Charles needed funds for war with Scotland. When Parliament met again in 1640, Hampden sat among its members. The following year an act declared the very judgment against him unlawful.",
      "depictionLabel": "Reconstruction · John Hampden’s twenty shillings",
      "facts": [
        "Hampden had already gone to prison for refusing a forced loan in 1627.",
        "The disputed twenty shillings were assessed on land in Buckinghamshire, far from the coast.",
        "The court divided seven to five in 1638.",
        "The 1641 act named Hampden and ordered the court records of the proceedings cancelled."
      ],
      "lessonIds": [
        "lesson.states.taxation-war-and-constitutions"
      ],
      "sourceIds": [
        "source.wh107.ref2",
        "source.wh107.ref4",
        "source.wh107.ref5",
        "source.wh107.ref1",
        "source.wh107.ref6",
        "source.wh107.ref3",
        "source.wh107.ref7",
        "source.wh107.ref8"
      ],
      "mediaId": "media.wh107.hero",
      "unlockLessonId": "lesson.states.taxation-war-and-constitutions",
      "recallPrompt": "What brought Charles back to Parliament even after he won in court?"
    }
  ],
  "media": [
    {
      "id": "media.wh107.hero",
      "locator": mediaLocator('media.wh107.hero'),
      "alt": "Hampden grips a wooden rail as a clerk unrolls a pale document before judges in red robes in a crowded courtroom.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "John Hampden’s twenty shillings",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh107.ref2",
        "source.wh107.ref4",
        "source.wh107.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/states-taxation-war-and-constitutions.md#image-lifecycle"
    }
  ]
};
