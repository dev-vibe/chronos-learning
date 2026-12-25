import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh57Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.christianity.imperial-church",
      "status": "draft",
      "legacyAliases": [],
      "title": "Christianity and Imperial Power",
      "masthead": "c. 300–500 CE",
      "place": "The Roman Empire, from Milan to Nicaea",
      "chronology": {
        "startYear": 300,
        "endYear": 500,
        "display": "c. 300–500 CE",
        "approximate": true
      },
      "significance": "How did emperors go from taking meeting places away to calling bishops together?",
      "learningOutcome": "Christian communities gained legal protection and imperial backing. An emperor could bring bishops into one room while leaving them deeply divided about belief.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh57.story1",
          "heading": "Who owns the meeting house?",
          "purpose": "Introduce the dilemma facing a buyer of confiscated property.",
          "modules": [
            {
              "id": "module.wh57.story1",
              "type": "prose",
              "body": "Imagine buying a building from the Roman government. One morning the people who used to meet there turn up at the door. The emperors say you have to give it back. Who will repay you?\n\nThat was a real problem for buyers in 313 CE. Ten years earlier Roman rulers had ordered Christian churches torn down. In Nicomedia, guards demolished one within sight of the imperial palace. Other meeting places ended up for sale.",
              "claimIds": [
                "claim.wh57.story1"
              ],
              "sourceIds": [
                "source.wh57.ref1",
                "source.wh57.ref4",
                "source.wh57.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh57.story2",
          "heading": "An order to return property",
          "purpose": "Distinguish permission to worship from the right to reclaim a building.",
          "modules": [
            {
              "id": "module.wh57.story2",
              "type": "prose",
              "body": "In 311 Emperor Galerius had already allowed Christians to gather again under certain conditions. But where could a congregation meet if someone else owned its building?\n\nIn 313 the emperors Constantine and Licinius met at Milan. They agreed that everyone could choose which religion to follow. In Nicomedia, Licinius made the new order public. Buyers had to give the meeting places back at once. They could ask a Roman official for help recovering their money. The congregation owed them nothing.",
              "claimIds": [
                "claim.wh57.story2"
              ],
              "sourceIds": [
                "source.wh57.ref1",
                "source.wh57.ref4",
                "source.wh57.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh57.story3",
          "heading": "An emperor calls a meeting",
          "purpose": "Show how the emperor used material support to bring church leaders together.",
          "modules": [
            {
              "id": "module.wh57.story3",
              "type": "prose",
              "body": "By 325 Constantine wanted to settle a dispute about Jesus that was dividing Christian churches. He summoned bishops, the leaders of Christian communities, from cities across the empire. They met at Nicaea, now İznik in Türkiye.\n\nOne bishop, Eusebius, described the travelers who came from as far apart as Egypt and Spain. Just twelve years after the order to return meeting places, the emperor was even supplying horses to help some of the bishops reach his meeting.",
              "claimIds": [
                "claim.wh57.story3"
              ],
              "sourceIds": [
                "source.wh57.ref2",
                "source.wh57.ref7",
                "source.wh57.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh57.story4",
          "heading": "A dispute about Jesus",
          "purpose": "Explain how two Christians could call Jesus the Son of God and disagree about his beginning.",
          "modules": [
            {
              "id": "module.wh57.story4",
              "type": "prose",
              "body": "In the Egyptian city of Alexandria, a Christian named Arius and his bishop, Alexander, both called Jesus the Son of God. They disagreed over a question that sounds simple. Had the Son always existed?\n\nAlexander taught that the Father and the Son had always existed together. Arius wrote in a letter that even though the Son existed before time itself, he still had a beginning. In his view, only the Father had no beginning.",
              "claimIds": [
                "claim.wh57.story4"
              ],
              "sourceIds": [
                "source.wh57.ref2",
                "source.wh57.ref9"
              ]
            }
          ]
        },
        {
          "id": "section.wh57.story5",
          "heading": "The bishops write a creed",
          "purpose": "Distinguish a signed statement from lasting agreement across churches.",
          "modules": [
            {
              "id": "module.wh57.story5",
              "type": "prose",
              "body": "Most of the bishops signed a [[creed]], a statement of belief. It said the Son shared the Father’s very being. It ruled out the idea that there had ever been a time without the Son. Bishops who refused to sign risked being sent into exile, far from home.\n\nThink back to the buyer at the door. A governor could check who had handed over a building. How could anyone check what every Christian believed? More than thirty years later, bishops still disagreed over the wording.",
              "claimIds": [
                "claim.wh57.story5"
              ],
              "sourceIds": [
                "source.wh57.ref1",
                "source.wh57.ref2",
                "source.wh57.ref3",
                "source.wh57.ref10",
                "source.wh57.ref11"
              ]
            },
            {
              "id": "module.wh57.evidence",
              "type": "knowledge",
              "eyebrow": "A governor and a congregation",
              "title": "A governor and a congregation",
              "body": "Match two readers to the messages below, each retold in plain words. A governor needs to settle a claim to a building. A church in Caesarea wants to know what its bishop agreed to at Nicaea. Which message would you send each reader? Then spot the word a later council wanted to drop.",
              "items": [
                {
                  "label": "313 · Imperial order",
                  "detail": "Even if the new owner received the meeting place as a gift, see that the Christian community gets it back without paying."
                },
                {
                  "label": "325 · Nicaea",
                  "detail": "The Son shares the same essence as the Father. Here, essence means what makes God who God is."
                },
                {
                  "label": "359 · Sirmium",
                  "detail": "Stop using the word essence when speaking of God. Say that the Son is like the Father in every way."
                }
              ],
              "sourceIds": [
                "source.wh57.ref1",
                "source.wh57.ref3",
                "source.wh57.ref4",
                "source.wh57.ref10",
                "source.wh57.ref11"
              ],
              "claimIds": [
                "claim.wh57.clue1",
                "claim.wh57.clue2",
                "claim.wh57.clue3",
                "claim.wh57.finding"
              ]
            },
            {
              "id": "module.wh57.finding",
              "type": "prose",
              "body": "The governor could use the first message to decide who got the building. Bishop Eusebius actually sent the second to his church in Caesarea. Just 34 years later, the council at Sirmium wanted to drop the word essence. Even the words Christians should use to describe the Son were still in dispute.",
              "sourceIds": [
                "source.wh57.ref1",
                "source.wh57.ref3",
                "source.wh57.ref4",
                "source.wh57.ref10",
                "source.wh57.ref11"
              ],
              "claimIds": [
                "claim.wh57.clue1",
                "claim.wh57.clue2",
                "claim.wh57.clue3",
                "claim.wh57.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh57.think",
          "heading": "Your turn",
          "purpose": "The order let people choose a religion, so neighbors could continue worshipping in different ways.",
          "modules": [
            {
              "id": "module.wh57.think1",
              "type": "prompt",
              "promptId": "prompt.wh57.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh57.think2",
              "type": "prompt",
              "promptId": "prompt.wh57.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh57.word1",
          "label": "creed",
          "kind": "word",
          "primarySectionId": "section.wh57.story5",
          "definition": "A short account of beliefs a religious community holds together.",
          "gloss": "statement of belief",
          "featured": true,
          "claimIds": [
            "claim.wh57.story5"
          ],
          "sourceIds": [
            "source.wh57.ref1",
            "source.wh57.ref2",
            "source.wh57.ref3",
            "source.wh57.ref10",
            "source.wh57.ref11"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh57.story1",
        "section.wh57.story2",
        "section.wh57.story3",
        "section.wh57.story4",
        "section.wh57.story5",
        "section.wh57.think"
      ],
      "claimIds": [
        "claim.wh57.story1",
        "claim.wh57.story2",
        "claim.wh57.story3",
        "claim.wh57.story4",
        "claim.wh57.story5",
        "claim.wh57.clue1",
        "claim.wh57.clue2",
        "claim.wh57.clue3",
        "claim.wh57.finding"
      ],
      "sourceIds": [
        "source.wh57.ref1",
        "source.wh57.ref4",
        "source.wh57.ref5",
        "source.wh57.ref6",
        "source.wh57.ref2",
        "source.wh57.ref7",
        "source.wh57.ref8",
        "source.wh57.ref9",
        "source.wh57.ref3",
        "source.wh57.ref10",
        "source.wh57.ref11"
      ],
      "mediaIds": [
        "media.wh57.hero"
      ],
      "promptIds": [
        "prompt.wh57.read",
        "prompt.wh57.apply"
      ],
      "heroMediaId": "media.wh57.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "Ancient writers preserved the order to return Christian meeting places in 313. The painter imagined this doorway, the official and the returning congregation."
    }
  ],
  "claims": [
    {
      "id": "claim.wh57.story1",
      "statement": "The order of 313 covered former Christian meeting places bought from the Roman treasury.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref1",
        "source.wh57.ref4",
        "source.wh57.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh57.story2",
      "statement": "The agreement of Constantine and Licinius in 313 extended freedom of worship to Christians and followers of other religions.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref1",
        "source.wh57.ref4",
        "source.wh57.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh57.story3",
      "statement": "Constantine summoned bishops from many regions to Nicaea in 325 and provided transport for the journey.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref2",
        "source.wh57.ref7",
        "source.wh57.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh57.story4",
      "statement": "Arius wrote that the Son had a beginning and that his bishop taught the Son had always existed.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref2",
        "source.wh57.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh57.story5",
      "statement": "Most bishops at Nicaea signed a creed that rejected the idea of a time when the Son did not exist.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref1",
        "source.wh57.ref2",
        "source.wh57.ref3",
        "source.wh57.ref10",
        "source.wh57.ref11"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh57.clue1",
      "statement": "313 · Imperial order — Even if the new owner received the meeting place as a gift, see that the Christian community gets it back without paying.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref1",
        "source.wh57.ref3",
        "source.wh57.ref4",
        "source.wh57.ref10",
        "source.wh57.ref11"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh57.clue2",
      "statement": "325 · Nicaea — The Son shares the same essence as the Father. Here, essence means what makes God who God is.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref1",
        "source.wh57.ref3",
        "source.wh57.ref4",
        "source.wh57.ref10",
        "source.wh57.ref11"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh57.clue3",
      "statement": "359 · Sirmium — Stop using the word essence when speaking of God. Say that the Son is like the Father in every way.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref1",
        "source.wh57.ref3",
        "source.wh57.ref4",
        "source.wh57.ref10",
        "source.wh57.ref11"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh57.finding",
      "statement": "The governor could use the first message to decide who got the building. Bishop Eusebius actually sent the second to his church in Caesarea. Just 34 years later, the council at Sirmium wanted to drop the word essence. Even the words Christians should use to describe the Son were still in dispute.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref1",
        "source.wh57.ref3",
        "source.wh57.ref4",
        "source.wh57.ref10",
        "source.wh57.ref11"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh57.ref1",
      "title": "Fourth Century Christianity » Edict of Milan (A.D. 313)",
      "publisher": "Fourth Century Christianity, Wisconsin Lutheran College",
      "url": "https://www.fourthcentury.com/edict-of-milan-a-d-313/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Eusebius, Church History 10.5.4–8, Milan and religious choice, §§9–12, return of property even if bought or received as a gift, petitions for compensation, §14, public notice. Compare Lactantius, ch. 48.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh57.ref2",
      "title": "Fourth Century Christianity » Council of Nicaea (AD 325)",
      "publisher": "Fourth Century Christianity",
      "url": "https://www.fourthcentury.com/council-of-nicaea-ad-325/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Date, Summoned by, Key Participants, Key Issues and Key Events. Constantine convened the bishops in 325. Most signed the creed and refusal risked exile.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh57.ref3",
      "title": "Fourth Century Christianity » Creed of the Council of Nicaea",
      "publisher": "Fourth Century Christianity",
      "url": "https://www.fourthcentury.com/urkunde-24/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The 325 text, article on the Son and closing condemnations. The Son shares the Father’s being and the council rejects the claim that there was a time without him.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh57.ref4",
      "title": "Lactantius, Of the Manner in Which the Persecutors Died",
      "publisher": "Lactantius, Of the Manner in Which the Persecutors Died",
      "url": "https://www.newadvent.org/fathers/0705.htm",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Ch. 12, destruction of the church within sight of the palace at Nicomedia. Ch. 48, Licinius orders the property instructions addressed to the provincial governor made public there."
    },
    {
      "id": "source.wh57.ref5",
      "title": "The Great Persecution and Imperial Ideology: Patterns of Communication on Tetrarchic Coinage",
      "publisher": "The Great Persecution and Imperial Ideology: Patterns of Communication on Tetrarchic Coinage",
      "url": "https://www.cambridge.org/core/books/abs/religious-violence-in-the-ancient-world/great-persecution-and-imperial-ideology-patterns-of-communication-on-tetrarchic-coinage/041672BD52E5CC96AFCCB3F3567F8AD2",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Erika Manders, Religious Violence in the Ancient World, Cambridge University Press, ch. 8, summary, opening sentences. The order to demolish churches at the outset of the persecution in 303."
    },
    {
      "id": "source.wh57.ref6",
      "title": "Edict of Toleration of Galerius (A.D. 311)",
      "publisher": "Edict of Toleration of Galerius (A.D. 311)",
      "url": "https://www.fourthcentury.com/edict-of-toleration-of-galerius-a-d-311/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Eusebius, Church History 8.17.6–10, especially §9. Conditional permission for Christian gatherings and meeting places."
    },
    {
      "id": "source.wh57.ref7",
      "title": "Eusebius, Life of Constantine (Book III)",
      "publisher": "Eusebius, Life of Constantine (Book III)",
      "url": "https://www.newadvent.org/fathers/25023.htm",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Chs. 6–7, the emperor’s invitations and provision of horses, travelers from Egypt and Spain. Ch. 12, reported appeal for unity."
    },
    {
      "id": "source.wh57.ref8",
      "title": "A Global Ecumenical Moment? Reflections on the 1700 years of the Nicene Creed",
      "publisher": "A Global Ecumenical Moment? Reflections on the 1700 years of the Nicene Creed",
      "url": "https://events.williams.edu/event/a-global-ecumenical-moment-reflections-on-the-1700-years-of-the-nicene-creed/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Williams College, opening sentence of event description. Identifies ancient Nicaea as İznik in present-day Türkiye."
    },
    {
      "id": "source.wh57.ref9",
      "title": "Letter of Arius to Eusebius of Nicomedia",
      "publisher": "Letter of Arius to Eusebius of Nicomedia",
      "url": "https://www.fourthcentury.com/urkunde-1/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Introduction and §§1–4. Arius describes Bishop Alexander’s view, affirms the Son existed before time and also argues the Son had a beginning."
    },
    {
      "id": "source.wh57.ref10",
      "title": "Letter of Eusebius of Caesarea to his church regarding the Nicene Creed",
      "publisher": "Letter of Eusebius of Caesarea to his church regarding the Nicene Creed",
      "url": "https://www.fourthcentury.com/urkunde-22/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Salutation and §1, the recipients of two statements of faith. §§7–10, the council’s version and debate about the language of shared being."
    },
    {
      "id": "source.wh57.ref11",
      "title": "Fourth Creed of Sirmium or “The Dated Creed” (CPG 8581)",
      "publisher": "Fourth Creed of Sirmium or “The Dated Creed” (CPG 8581)",
      "url": "https://www.fourthcentury.com/fourth-creed-of-sirmium-or-the-dated-creed/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Sirmium, 359, in Athanasius, De Synodis 8 and Socrates, Church History 2.37.18–24. The closing paragraph rejects the term for essence and speaks of likeness in every respect."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh57.read",
      "lessonId": "lesson.christianity.imperial-church",
      "kind": "supported-selection",
      "required": true,
      "question": "How did Constantine try to settle the disagreement about Jesus?",
      "hint": "Look again at “An emperor calls a meeting”.",
      "explanation": "Constantine could gather church leaders to argue over their beliefs and write a creed.",
      "options": [
        {
          "label": "He gave buyers their meeting houses back.",
          "feedback": "Look again at “An emperor calls a meeting”. Think about who traveled to Nicaea.",
          "id": "option.wh57.choice2"
        },
        {
          "label": "He let the officials who sold the buildings decide.",
          "feedback": "Look again at “An emperor calls a meeting”. Think about who traveled to Nicaea.",
          "id": "option.wh57.choice3"
        },
        {
          "label": "He brought bishops from many cities together.",
          "feedback": "Constantine could gather church leaders to argue over their beliefs and write a creed.",
          "id": "option.wh57.choice1"
        }
      ],
      "bestOptionId": "option.wh57.choice1"
    },
    {
      "id": "prompt.wh57.apply",
      "lessonId": "lesson.christianity.imperial-church",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a Christian in 313 hears that the emperors have made everyone a Christian. What part of the new order would surprise her?",
      "hint": "Look again at “An order to return property”. Think about people who followed other religions.",
      "explanation": "The order let people choose a religion, so neighbors could continue worshipping in different ways."
    }
  ],
  "cards": [
    {
      "id": "card.wh57.story",
      "title": "The Edict of Milan",
      "category": "event",
      "cardClass": "turning-point",
      "date": {
        "startYear": 300,
        "endYear": 500,
        "display": "c. 300–500 CE",
        "approximate": true
      },
      "place": "The Roman Empire, from Milan to Nicaea",
      "significance": "Roman rulers ordered Christian meeting places returned even if the new owners had paid for them.",
      "revealTitle": "The Edict of Milan",
      "revealBody": "Picture two owners standing at neighboring doors. One paid for a meeting house. The other got one as a gift. Both had to give the buildings back free of charge, and both could appeal to a Roman official for help.",
      "depictionLabel": "Reconstruction · The Edict of Milan",
      "facts": [
        "Constantine and Licinius agreed at Milan that people could choose their religion.",
        "Licinius made the order public in Nicomedia, where guards had torn down a church ten years earlier.",
        "The order also covered other property belonging to Christian communities.",
        "The governor was told to make the order known to everyone."
      ],
      "lessonIds": [
        "lesson.christianity.imperial-church"
      ],
      "sourceIds": [
        "source.wh57.ref1",
        "source.wh57.ref4",
        "source.wh57.ref5",
        "source.wh57.ref6",
        "source.wh57.ref2",
        "source.wh57.ref7",
        "source.wh57.ref8",
        "source.wh57.ref9",
        "source.wh57.ref3",
        "source.wh57.ref10",
        "source.wh57.ref11"
      ],
      "mediaId": "media.wh57.hero",
      "unlockLessonId": "lesson.christianity.imperial-church",
      "recallPrompt": "If someone received a meeting house as a gift, what did the returning congregation owe them?"
    }
  ],
  "media": [
    {
      "id": "media.wh57.hero",
      "locator": mediaLocator('media.wh57.hero'),
      "alt": "Two adults and two children stand in a doorway while an official holds an open scroll in the courtyard.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Edict of Milan",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh57.ref1",
        "source.wh57.ref4",
        "source.wh57.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/christianity-imperial-church.md#image-lifecycle"
    }
  ]
};
