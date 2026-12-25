import type { AuthoredContentModule } from '../assemble';

export const wh74Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.china.song-commercial-revolution",
      "status": "draft",
      "legacyAliases": [],
      "title": "Song China's Commercial Revolution",
      "masthead": "960–1279 CE",
      "place": "Sichuan in Song China",
      "chronology": {
        "startYear": 960,
        "endYear": 1279,
        "display": "960–1279 CE",
        "approximate": false
      },
      "significance": "Why would a stranger hand over real goods for a piece of paper?",
      "learningOutcome": "Stores and later the Song government made paper promises useful over long distances. The wider those promises traveled, the more people depended on the issuer.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh74.story1",
          "heading": "Traveling with heavy money",
          "purpose": "A good day’s business could leave a trader wondering how much of the profit would go toward hiring someone to help carry the money home.",
          "modules": [
            {
              "id": "module.wh74.story1",
              "type": "prose",
              "body": "Try lifting a bag of a thousand metal coins. Now picture a merchant in Song China who has to carry several thousand of them over a mountain road. A good day’s business could leave a trader wondering how much of the profit would go toward hiring someone to help carry the money home.",
              "claimIds": [
                "claim.wh74.story1"
              ],
              "sourceIds": [
                "source.wh74.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh74.story2",
          "heading": "A receipt for coins",
          "purpose": "One answer was to leave the coins with a shop that would keep them safe.",
          "modules": [
            {
              "id": "module.wh74.story2",
              "type": "prose",
              "body": "One answer was to leave the coins with a shop that would keep them safe. The merchant got a paper [[receipt]] in return. At first glance it seemed a poor trade. Anyone could tear the paper in half. What mattered was that the shop would hand over coins when the merchant brought the receipt back.",
              "claimIds": [
                "claim.wh74.story2"
              ],
              "sourceIds": [
                "source.wh74.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh74.story3",
          "heading": "Paying a second merchant",
          "purpose": "The seller knows the shop and trusts it to pay.",
          "modules": [
            {
              "id": "module.wh74.story3",
              "type": "prose",
              "body": "Now imagine the traveler needs to buy cloth. The seller knows the shop and trusts it to pay. Why carry coins from the shop to the cloth stall if the seller will take the paper instead? When people started passing a promise of payment from hand to hand, the paper itself could work as money.",
              "claimIds": [
                "claim.wh74.story3"
              ],
              "sourceIds": [
                "source.wh74.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh74.story4",
          "heading": "The government takes over",
          "purpose": "In Sichuan, merchants issued paper notes.",
          "modules": [
            {
              "id": "module.wh74.story4",
              "type": "prose",
              "body": "In Sichuan, merchants issued paper notes. During the 1020s the Song government took over the job. Officials could have many notes printed on the same terms. A buyer and seller who had never met might both recognize the government’s promise, even if neither knew much about the other’s business.",
              "claimIds": [
                "claim.wh74.story4"
              ],
              "sourceIds": [
                "source.wh74.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh74.story5",
          "heading": "Promises come due",
          "purpose": "The court had expensive armies to supply along its western borders.",
          "modules": [
            {
              "id": "module.wh74.story5",
              "type": "prose",
              "body": "The court had expensive armies to supply along its western borders. Printing more notes could help pay the bills today. But what if too many people turned up to collect coins tomorrow? A seller who feared getting less than promised might ask for more paper for the same roll of cloth. Even very good printing couldn’t make people trust a doubtful promise.",
              "claimIds": [
                "claim.wh74.story5"
              ],
              "sourceIds": [
                "source.wh74.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh74.think",
          "heading": "Your turn",
          "purpose": "The baker might hand over a full order of bread today and get only half the money later.",
          "modules": [
            {
              "id": "module.wh74.think1",
              "type": "prompt",
              "promptId": "prompt.wh74.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh74.think2",
              "type": "prompt",
              "promptId": "prompt.wh74.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh74.word1",
          "label": "receipt",
          "kind": "word",
          "primarySectionId": "section.wh74.story2",
          "definition": "Here, a paper recording the coins someone left with a shop.",
          "gloss": "written record of payment",
          "featured": true,
          "claimIds": [
            "claim.wh74.story2"
          ],
          "sourceIds": [
            "source.wh74.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh74.story1",
        "section.wh74.story2",
        "section.wh74.story3",
        "section.wh74.story4",
        "section.wh74.story5",
        "section.wh74.think"
      ],
      "claimIds": [
        "claim.wh74.story1",
        "claim.wh74.story2",
        "claim.wh74.story3",
        "claim.wh74.story4",
        "claim.wh74.story5"
      ],
      "sourceIds": [
        "source.wh74.ref1",
        "source.wh74.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh74.read",
        "prompt.wh74.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh74.story1",
      "statement": "A good day’s business could leave a trader wondering how much of the profit would go toward hiring someone to help carry the money home.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh74.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh74.story2",
      "statement": "One answer was to leave the coins with a shop that would keep them safe.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh74.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh74.story3",
      "statement": "The seller knows the shop and trusts it to pay.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh74.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh74.story4",
      "statement": "In Sichuan, merchants issued paper notes.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh74.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh74.story5",
      "statement": "The court had expensive armies to supply along its western borders.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh74.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh74.ref1",
      "title": "Song Dynasty China, From Copper Coins to Paper Notes",
      "publisher": "Columbia University, Asia for Educators",
      "url": "https://afe.easia.columbia.edu/songdynasty-module/econ-rev-money.html",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. From Copper Coins to Paper Notes, deposit shops and 1020s. Merchant receipts and government takeover. The Marco Polo quotation concerns the later Yuan.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh74.ref2",
      "title": "Chen, Capitalizing China, Financing Strategies for Nation Building",
      "publisher": "Yale International Center for Finance",
      "url": "https://depot.som.yale.edu/icf/papers/fileuploads/2697/original/2011_ICF_WPS_Capitalizing_China_Financing_Strategies_for_Nation_Building_Chen.pdf#page=12",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Discussion of Song deficits, western campaigns and Sichuan jiaozi. Fiscal interpretation. Avoid precise priority claims from this retrospective comparison.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh74.read",
      "lessonId": "lesson.china.song-commercial-revolution",
      "kind": "supported-selection",
      "required": true,
      "question": "When could a receipt start working as money?",
      "hint": "Look again at “Paying a second merchant”. What did the cloth seller agree to take?",
      "explanation": "The paper could pass between traders because they trusted the promise behind it.",
      "options": [
        {
          "label": "When a seller would take it in payment for goods.",
          "feedback": "The paper could pass between traders because they trusted the promise behind it.",
          "id": "option.wh74.choice1"
        },
        {
          "label": "When a shop refused to give any coins back.",
          "feedback": "Look again at “Paying a second merchant”. What did the cloth seller agree to take?",
          "id": "option.wh74.choice2"
        },
        {
          "label": "When a merchant put coins on longer strings.",
          "feedback": "Look again at “Paying a second merchant”. What did the cloth seller agree to take?",
          "id": "option.wh74.choice3"
        }
      ],
      "bestOptionId": "option.wh74.choice1"
    },
    {
      "id": "prompt.wh74.apply",
      "lessonId": "lesson.china.song-commercial-revolution",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a shop pays out only half the coins it promised. Why might a baker turn down its next receipt?",
      "hint": "Look again at “Promises come due”. Think about what the baker could get for that paper tomorrow.",
      "explanation": "The baker might hand over a full order of bread today and get only half the money later."
    }
  ]
};
