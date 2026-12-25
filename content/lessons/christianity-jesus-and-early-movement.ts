import { mediaLocator } from '../shared/media-locator';
import type { AuthoredContentModule } from '../assemble';

export const wh49Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.christianity.jesus-and-early-movement",
      "status": "draft",
      "legacyAliases": [],
      "title": "Jesus and the Early Christian Movement",
      "masthead": "c. 20–200 CE",
      "place": "Galilee, Jerusalem and Corinth",
      "chronology": {
        "startYear": 20,
        "endYear": 200,
        "display": "c. 20–200 CE",
        "approximate": true
      },
      "significance": "How did a Jewish teacher from Galilee end up changing who ate together in a Greek city?",
      "learningOutcome": "After Rome crucified Jesus, followers who believed he had risen carried his teaching to new cities. Welcoming people from different backgrounds proved harder than sending an invitation.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh49.story1",
          "heading": "A supper in Corinth",
          "purpose": "Introduce Paul through his connection to the people eating together in Corinth.",
          "modules": [
            {
              "id": "module.wh49.story1",
              "type": "prose",
              "body": "At a supper in Corinth, a city in Greece, one person went hungry while another got drunk. That’s how Paul described it in a letter to the diners.\n\nPaul had helped bring these people together as followers of Jesus. Now, in the 50s CE, he was writing to them from another city, Ephesus. They’d gathered to remember Jesus. How could they shame someone who had nothing?",
              "claimIds": [
                "claim.wh49.story1",
                "claim.wh49.letter",
                "claim.wh49.bread"
              ],
              "sourceIds": [
                "source.wh49.ref1",
                "source.wh49.ref3",
                "source.wh49.ref9",
                "source.wh49.ref11"
              ]
            }
          ]
        },
        {
          "id": "section.wh49.story2",
          "heading": "Jesus and his followers",
          "purpose": "Place Jesus in Jewish life under Roman power and distinguish a later account of his teaching from Paul’s letter.",
          "modules": [
            {
              "id": "module.wh49.story2",
              "type": "prose",
              "body": "A generation earlier, Jesus had been teaching in Galilee, a region under Roman power. Jesus was Jewish, as were his first followers. He taught that God’s kingdom was near.\n\nOne account of his life, the Gospel of Mark, was written around 70 CE, after Paul’s letter. It tells of a man who asked Jesus which commandment mattered most. Jesus chose two from Jewish scripture. He said to love God and to love your neighbor as much as yourself. The man agreed.",
              "claimIds": [
                "claim.wh49.story2",
                "claim.wh49.roots",
                "claim.wh49.mark",
                "claim.wh49.neighbor"
              ],
              "sourceIds": [
                "source.wh49.ref2",
                "source.wh49.ref4",
                "source.wh49.ref5",
                "source.wh49.ref3",
                "source.wh49.ref6",
                "source.wh49.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh49.story3",
          "heading": "An execution in Jerusalem",
          "purpose": "Distinguish the Roman execution, the belief followers spread and what some in Corinth disputed.",
          "modules": [
            {
              "id": "module.wh49.story3",
              "type": "prose",
              "body": "Around 30 CE, Roman authorities had Jesus crucified at Jerusalem in Judea. He died on a cross. His followers came to believe that God had raised him from the dead. They carried this belief in the [[resurrection]] to other cities.\n\nIn Corinth, that raised a question. Would other people rise from the dead too? Paul believed they would. His letter tells us that some in the group disagreed.",
              "claimIds": [
                "claim.wh49.story3",
                "claim.wh49.belief",
                "claim.wh49.dispute"
              ],
              "sourceIds": [
                "source.wh49.ref2",
                "source.wh49.ref4",
                "source.wh49.ref5",
                "source.wh49.ref8",
                "source.wh49.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh49.story4",
          "heading": "Paul travels between cities",
          "purpose": "Show how the movement crossed communities through travel, letters and meetings in homes.",
          "modules": [
            {
              "id": "module.wh49.story4",
              "type": "prose",
              "body": "Paul was Jewish. He’d once tried to stop Jesus’ followers. Now he traveled from city to city inviting people to join them. He told the Corinthians that Jews and people who weren’t Jewish belonged together, like parts of one body.\n\nSome groups met in homes. At the end of his letter, Paul passed along greetings from Aquila and Prisca and the people who gathered in their house. One letter could connect two whole groups.",
              "claimIds": [
                "claim.wh49.story4",
                "claim.wh49.letter",
                "claim.wh49.belong",
                "claim.wh49.homes"
              ],
              "sourceIds": [
                "source.wh49.ref4",
                "source.wh49.ref8",
                "source.wh49.ref3",
                "source.wh49.ref9",
                "source.wh49.ref11",
                "source.wh49.ref2",
                "source.wh49.ref12",
                "source.wh49.ref13"
              ]
            }
          ]
        },
        {
          "id": "section.wh49.story5",
          "heading": "Waiting for each other",
          "purpose": "Connect the supper Paul criticizes with the meal he asks the group to remember.",
          "modules": [
            {
              "id": "module.wh49.story5",
              "type": "prose",
              "body": "Imagine coming to supper empty-handed and watching a neighbor eat a whole meal. Paul wanted the Corinthians to remember what Jesus had done with a loaf of bread.",
              "claimIds": [
                "claim.wh49.story5",
                "claim.wh49.bread"
              ],
              "sourceIds": [
                "source.wh49.ref1",
                "source.wh49.ref10"
              ]
            },
            {
              "id": "module.wh49.letter",
              "type": "knowledge",
              "eyebrow": "1 Corinthians 11 · In plain words",
              "title": "Paul’s letter to Corinth",
              "body": "What does Paul want the diners to do differently? As you read, notice who gets to tell the story.",
              "items": [
                {
                  "label": "Verses 20–22",
                  "detail": "People eat their own suppers. One goes hungry while another gets drunk. Paul says they’re shaming people who have nothing."
                },
                {
                  "label": "Verses 23–26",
                  "detail": "Paul tells how Jesus broke a loaf of bread before he died and asked his followers to remember him when they did the same."
                },
                {
                  "label": "Verses 33–34",
                  "detail": "Paul asks them to wait for each other when they meet to eat. He tells anyone who’s hungry to eat at home."
                }
              ],
              "claimIds": [
                "claim.wh49.story1",
                "claim.wh49.story5",
                "claim.wh49.bread",
                "claim.wh49.remedy"
              ],
              "sourceIds": [
                "source.wh49.ref1",
                "source.wh49.ref3",
                "source.wh49.ref10"
              ]
            },
            {
              "id": "module.wh49.voices",
              "type": "prose",
              "body": "Paul speaks up for the person who went hungry. We never hear from that diner in this letter. Did anyone pass them the bread the next time?",
              "claimIds": [
                "claim.wh49.voices"
              ],
              "sourceIds": [
                "source.wh49.ref1",
                "source.wh49.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh49.think",
          "heading": "Your turn",
          "purpose": "Use Paul’s complaint to explain the problem and plan a welcome for a guest who brings nothing.",
          "modules": [
            {
              "id": "module.wh49.think1",
              "type": "prompt",
              "promptId": "prompt.wh49.read",
              "claimIds": [
                "claim.wh49.story1",
                "claim.wh49.story5",
                "claim.wh49.belong",
                "claim.wh49.remedy"
              ],
              "sourceIds": [
                "source.wh49.ref1",
                "source.wh49.ref3",
                "source.wh49.ref10",
                "source.wh49.ref2",
                "source.wh49.ref4",
                "source.wh49.ref12"
              ]
            },
            {
              "id": "module.wh49.think2",
              "type": "prompt",
              "promptId": "prompt.wh49.apply",
              "claimIds": [
                "claim.wh49.story5",
                "claim.wh49.bread",
                "claim.wh49.remedy"
              ],
              "sourceIds": [
                "source.wh49.ref1",
                "source.wh49.ref10"
              ]
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh49.word1",
          "label": "resurrection",
          "kind": "word",
          "primarySectionId": "section.wh49.story3",
          "definition": "Jesus’ followers believed that God had raised him from the dead.",
          "gloss": "rising from the dead",
          "featured": true,
          "claimIds": [
            "claim.wh49.belief"
          ],
          "sourceIds": [
            "source.wh49.ref4",
            "source.wh49.ref8"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh49.story1",
        "section.wh49.story2",
        "section.wh49.story3",
        "section.wh49.story4",
        "section.wh49.story5",
        "section.wh49.think"
      ],
      "claimIds": [
        "claim.wh49.story1",
        "claim.wh49.letter",
        "claim.wh49.story2",
        "claim.wh49.roots",
        "claim.wh49.mark",
        "claim.wh49.neighbor",
        "claim.wh49.story3",
        "claim.wh49.belief",
        "claim.wh49.dispute",
        "claim.wh49.story4",
        "claim.wh49.belong",
        "claim.wh49.homes",
        "claim.wh49.story5",
        "claim.wh49.bread",
        "claim.wh49.remedy",
        "claim.wh49.voices"
      ],
      "sourceIds": [
        "source.wh49.ref1",
        "source.wh49.ref2",
        "source.wh49.ref3",
        "source.wh49.ref4",
        "source.wh49.ref5",
        "source.wh49.ref6",
        "source.wh49.ref7",
        "source.wh49.ref8",
        "source.wh49.ref9",
        "source.wh49.ref10",
        "source.wh49.ref11",
        "source.wh49.ref12",
        "source.wh49.ref13"
      ],
      "mediaIds": [
        "media.wh49.supper"
      ],
      "promptIds": [
        "prompt.wh49.read",
        "prompt.wh49.apply"
      ],
      "heroMediaId": "media.wh49.supper",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "Paul describes a supper where some went hungry. The people, the room and the moment someone arrives are imagined."
    }
  ],
  "claims": [
    {
      "id": "claim.wh49.story1",
      "statement": "Paul reports divisions at a supper in Corinth where one diner went hungry and another got drunk.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref1",
        "source.wh49.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.letter",
      "statement": "In the 50s CE Paul wrote from Ephesus to the community he had helped establish at Corinth in Greece.",
      "kind": "interpretation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref3",
        "source.wh49.ref9",
        "source.wh49.ref11"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.story2",
      "statement": "Jesus taught in Galilee under Roman power, preaching that God’s kingdom was near.",
      "kind": "interpretation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref2",
        "source.wh49.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.roots",
      "statement": "Jesus and his earliest followers were Jewish.",
      "kind": "interpretation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref4",
        "source.wh49.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.mark",
      "statement": "The Gospel of Mark was likely written around 70 CE, after Paul’s letter to Corinth.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh49.ref3",
        "source.wh49.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.neighbor",
      "statement": "Mark portrays Jesus and a scribe agreeing on love of God and neighbor.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.story3",
      "statement": "Around 30 CE Roman authorities crucified Jesus at Jerusalem in Judea.",
      "kind": "interpretation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref2",
        "source.wh49.ref4",
        "source.wh49.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.belief",
      "statement": "Early followers proclaimed that God had raised Jesus from the dead and carried that message beyond Judea.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref4",
        "source.wh49.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.dispute",
      "statement": "Paul reports disagreement at Corinth over whether the dead would rise.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref3",
        "source.wh49.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.story4",
      "statement": "Paul was Jewish and traveled to spread the message of a movement he had once opposed.",
      "kind": "interpretation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref4",
        "source.wh49.ref8",
        "source.wh49.ref13"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.belong",
      "statement": "Paul argued that Jews and non-Jews could belong to one community of Jesus’ followers.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref2",
        "source.wh49.ref4",
        "source.wh49.ref12"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.homes",
      "statement": "Followers met in homes. Paul sent greetings to Corinth from the group meeting at the home of Aquila and Prisca.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref9",
        "source.wh49.ref11"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.story5",
      "statement": "Paul criticizes people eating their own suppers while humiliating those with nothing.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref1",
        "source.wh49.ref10"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.bread",
      "statement": "Paul recalls Jesus breaking bread and asking his followers to remember him.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.remedy",
      "statement": "In the NRSVue reading Paul urges the diners to wait for each other and tells hungry people to eat at home.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref1",
        "source.wh49.ref10"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.voices",
      "statement": "This passage gives neither the hungry diners’ own account nor the outcome of Paul’s advice.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh49.ref1",
        "source.wh49.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh49.ref1",
      "title": "1 Corinthians 11:17–34",
      "publisher": "NRSVue via Bible Gateway",
      "url": "https://www.biblegateway.com/passage/?search=1+Corinthians+11%3A17%E2%80%9334&version=NRSVUE",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Verses 17–22, 23–26 and 33–34. Paul reports divisions, recalls the bread and cup, and instructs the diners. His account gives no seating plan or outcome.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref2",
      "title": "Rebecca Denova, Early Christianity",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/article/1205/early-christianity/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. “Roots in Second Temple Judaism,” from Roman control to Paul’s mission. A broad survey. Local governments differed and communities disagreed over who could join.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref3",
      "title": "The First Letter to the Corinthians, introduction",
      "publisher": "United States Conference of Catholic Bishops",
      "url": "https://bible.usccb.org/bible/1corinthians/0",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Opening paragraphs on the community, correspondence and date. Estimates about 56 CE for the letter. The text itself does not give a year.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref4",
      "title": "Paula Fredriksen, What You See Is What You Get: Context and Content in Current Research on the Historical Jesus",
      "publisher": "Theology Today 52.1 (1995), via Boston University",
      "url": "https://www.bu.edu/religion/files/pdf/What-You-See-is-What-You-Get-Context-and-Content-in-Current-Research-on-the-Historical-Jesus.pdf#page=4",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Pages 76–77. Historical synthesis of Galilee, Roman execution, resurrection belief and non-Jewish followers. The reasons for the execution are debated.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref5",
      "title": "Rebecca Denova, Jesus Christ",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/Jesus_Christ/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Introduction and “The Dates for Jesus.” Jewish setting, kingdom and approximate date of death. Same author as Early Christianity.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref6",
      "title": "The Gospel According to Mark, introduction",
      "publisher": "United States Conference of Catholic Bishops",
      "url": "https://bible.usccb.org/bible/mark/0",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Discussion of Mark 1:14–15 and final dating paragraph before the outline. Approximate chronology only.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref7",
      "title": "Mark 12:28–34",
      "publisher": "NRSVue via Bible Gateway",
      "url": "https://www.biblegateway.com/passage/?search=Mark+12%3A28-34&version=NRSVUE",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. The scribe’s question and agreement, with cross-references to Deuteronomy 6 and Leviticus 19. A later narrative account.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref8",
      "title": "1 Corinthians 15:1–20",
      "publisher": "NRSVue via Bible Gateway",
      "url": "https://www.biblegateway.com/passage/?search=1+Corinthians+15%3A1-20&version=NRSVUE",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Verses 1–5, 8–12, 15 and 20. Paul recounts his past opposition, his message and a disagreement about resurrection. His account represents his side.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref9",
      "title": "1 Corinthians 16",
      "publisher": "United States Conference of Catholic Bishops",
      "url": "https://bible.usccb.org/bible/1corinthians/16",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Verses 5–9 and 19. Travel plans and greetings from Aquila, Prisca and their house gathering. The greetings identify another group, not the hosts of the disputed meal.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref10",
      "title": "Bruce W. Winter, Secular and Christian Responses to Corinthian Famines",
      "publisher": "Tyndale Bulletin 40 (1989)",
      "url": "https://www.tyndalebulletin.org/article/30535.pdf#page=17",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Page 102 and notes 80–81. Alternative reading of 11:21, 33. The circumstances of hunger at the gathering remain uncertain.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref11",
      "title": "The First Letter of Paul to the Corinthians, annotated introduction",
      "publisher": "University of Pennsylvania, hosted excerpt",
      "url": "https://web.english.upenn.edu/~cavitch/pdf-library/St_Paul_Romans.pdf#page=14",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. New Testament p. 267. Corinth in Roman Greece, house gatherings, move to Ephesus and an early 50s estimate. The location of the supper is unknown.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref12",
      "title": "1 Corinthians 12:12–13",
      "publisher": "NRSVue via Bible Gateway",
      "url": "https://www.biblegateway.com/passage/?search=1+Corinthians+12%3A12-13&version=NRSVUE",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Paul’s image of one body including Jews and Greeks. He is describing how the group should understand itself.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref13",
      "title": "Rebecca Denova, Paul the Apostle",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/Paul_the_Apostle/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Introduction and “A Founder of Christianity” on Paul’s Jewish background, opposition and travel. No claim of a single founder.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh49.read",
      "lessonId": "lesson.christianity.jesus-and-early-movement",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did the supper in Corinth upset Paul?",
      "hint": "Look again at “Waiting for each other”.",
      "explanation": "Eating separately left people who had little to bring out of a meal meant for everyone.",
      "options": [
        {
          "label": "The diners left some of their own people hungry.",
          "feedback": "Eating separately left people who had little to bring out of a meal meant for everyone.",
          "id": "option.wh49.choice1"
        },
        {
          "label": "The diners invited people who weren’t Jewish.",
          "feedback": "Look again at “Waiting for each other”. Think about who could bring a feast.",
          "id": "option.wh49.choice2"
        },
        {
          "label": "The diners met without waiting for Paul himself.",
          "feedback": "Look again at “Waiting for each other”. Think about who could bring a feast.",
          "id": "option.wh49.choice3"
        }
      ],
      "bestOptionId": "option.wh49.choice1"
    },
    {
      "id": "prompt.wh49.apply",
      "lessonId": "lesson.christianity.jesus-and-early-movement",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you’re hosting the next supper. How could you make sure a guest who brings nothing feels welcome?",
      "hint": "Look again at “Waiting for each other”. Think about when people begin eating and who gets bread.",
      "explanation": "Waiting until everyone arrives and sharing the bread would let everyone take part."
    }
  ],
  "cards": [
    {
      "id": "card.wh49.supper",
      "title": "A Supper in Corinth",
      "category": "event",
      "cardClass": "witness",
      "date": {
        "startYear": 50,
        "endYear": 59,
        "display": "50s CE",
        "approximate": true
      },
      "place": "Corinth, Greece",
      "significance": "A letter about a meal shows how hard it could be for Jesus’ followers to treat each other as members of one group.",
      "revealTitle": "A Supper in Corinth",
      "revealBody": "You followed a loaf of bread through Paul’s letter and thought about the guest who came with nothing.",
      "depictionLabel": "Reconstruction of a gathering in Corinth",
      "facts": [
        "Paul wrote from Ephesus to a group he’d helped bring together in Corinth.",
        "He described a supper where one person went hungry and another got drunk.",
        "He reminded the diners how Jesus had broken bread and asked them to remember him.",
        "Paul urged the diners to wait for each other. His letter leaves us wondering what happened at the next meal."
      ],
      "lessonIds": [
        "lesson.christianity.jesus-and-early-movement"
      ],
      "sourceIds": [
        "source.wh49.ref1",
        "source.wh49.ref3",
        "source.wh49.ref9",
        "source.wh49.ref10",
        "source.wh49.ref11"
      ],
      "mediaId": "media.wh49.supper",
      "unlockLessonId": "lesson.christianity.jesus-and-early-movement",
      "recallPrompt": "If everyone waited but ate only their own food, who might still go hungry?"
    }
  ],
  "media": [
    {
      "id": "media.wh49.supper",
      "locator": mediaLocator('media.wh49.supper'),
      "alt": "A diner breaks a loaf beside an empty bowl as a woman pauses in the doorway. Other guests are already eating.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "At supper in Corinth",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh49.ref1",
        "source.wh49.ref11"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/christianity-jesus-and-early-movement.md#image-lifecycle"
    }
  ]
};
