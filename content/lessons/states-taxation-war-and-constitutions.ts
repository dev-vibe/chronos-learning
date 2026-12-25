import type { AuthoredContentModule } from '../assemble';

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
          "purpose": "John Hampden lived far from the English coast.",
          "modules": [
            {
              "id": "module.wh107.story1",
              "type": "prose",
              "body": "John Hampden lived far from the English coast. King Charles I ordered him to help pay for ships. Hampden refused, and in 1637 his case went before the judges. Behind a bill for one man's share of the cost of defense lay a question that could change who ruled England. Whose permission did the king need to collect money?",
              "claimIds": [
                "claim.wh107.story1"
              ],
              "sourceIds": [
                "source.wh107.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh107.story2",
          "heading": "A king short of cash",
          "purpose": "In the 1620s Charles needed money for war.",
          "modules": [
            {
              "id": "module.wh107.story2",
              "type": "prose",
              "body": "In the 1620s Charles needed money for war. Members of Parliament could agree to taxes, and they could refuse. When the king failed to get the money he demanded, he ordered people to lend it to him. Some men who refused went to prison. A loan people had no choice about making looked a great deal like a tax.",
              "claimIds": [
                "claim.wh107.story2"
              ],
              "sourceIds": [
                "source.wh107.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh107.story3",
          "heading": "Parliament makes a demand",
          "purpose": "In 1628 Parliament presented the Petition of Right.",
          "modules": [
            {
              "id": "module.wh107.story3",
              "type": "prose",
              "body": "In 1628 Parliament presented the Petition of Right. It insisted that the king needed Parliament's [[consent]] to demand payments of this kind. Then Charles found another way to raise money. Coastal towns had long been called on to help provide ships in emergencies. Charles extended the demand inland and collected ship money year after year.",
              "claimIds": [
                "claim.wh107.story3"
              ],
              "sourceIds": [
                "source.wh107.ref1",
                "source.wh107.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh107.story4",
          "heading": "Hampden loses his case",
          "purpose": "The judges narrowly sided with the king.",
          "modules": [
            {
              "id": "module.wh107.story4",
              "type": "prose",
              "body": "The judges narrowly sided with the king. If Charles could decide for himself when the country was in danger, he had a way to raise money without calling Parliament back. The dispute deepened anger over royal power. Arguments about religion and rule across England, Scotland and Ireland also helped drive the kingdoms into civil war.",
              "claimIds": [
                "claim.wh107.story4"
              ],
              "sourceIds": [
                "source.wh107.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh107.story5",
          "heading": "A limit on royal taxes",
          "purpose": "In 1689, long after Hampden's defeat, England's Bill of Rights laid down a rule for the crown.",
          "modules": [
            {
              "id": "module.wh107.story5",
              "type": "prose",
              "body": "In 1689, long after Hampden's defeat, England's Bill of Rights laid down a rule for the crown. Parliament had to grant the money. If it granted a tax for a year, the ruler could not simply collect it for two. Many taxpayers still had no vote, but the king now had to return to Parliament to ask for more.",
              "claimIds": [
                "claim.wh107.story5"
              ],
              "sourceIds": [
                "source.wh107.ref3"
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
            "source.wh107.ref2"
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
        "claim.wh107.story5"
      ],
      "sourceIds": [
        "source.wh107.ref1",
        "source.wh107.ref2",
        "source.wh107.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh107.read",
        "prompt.wh107.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh107.story1",
      "statement": "John Hampden lived far from the English coast.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh107.story2",
      "statement": "In the 1620s Charles needed money for war.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh107.story3",
      "statement": "In 1628 Parliament presented the Petition of Right.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref1",
        "source.wh107.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh107.story4",
      "statement": "The judges narrowly sided with the king.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh107.story5",
      "statement": "In 1689, long after Hampden's defeat, England's Bill of Rights laid down a rule for the crown.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh107.ref3"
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
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. War finance and the 1628 petition. Refusal, forced payment and imprisonment. Institutional retrospective.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh107.ref2",
      "title": "Civil War People",
      "publisher": "UK National Archives",
      "url": "https://cdn.nationalarchives.gov.uk/documents/education/civil-war-people.pdf#page=3",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Civil War People, ship money background and competing perspectives. Inland extension, 1637 case and political context. Teaching selection.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh107.ref3",
      "title": "Bill of Rights, 1689, section 4",
      "publisher": "University of Chicago Press, Founders’ Constitution",
      "url": "https://press-pubs.uchicago.edu/founders/documents/a1_7_1s1.html",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Bill of Rights, 16 December 1689, section 4. The legal limit on raising money. Text alone cannot show practice after enactment.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh107.read",
      "lessonId": "lesson.states.taxation-war-and-constitutions",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did ship money worry members of Parliament?",
      "hint": "Look again at “Hampden loses his case”. Who decided when the country faced danger?",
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
  ]
};
