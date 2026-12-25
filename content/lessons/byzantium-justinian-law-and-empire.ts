import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh58Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.byzantium.justinian-law-and-empire",
      "status": "draft",
      "legacyAliases": [],
      "title": "Justinian's Byzantium: Law, Building, and War",
      "masthead": "527–565 CE",
      "place": "Constantinople, North Africa and Italy",
      "chronology": {
        "startYear": 527,
        "endYear": 565,
        "display": "527–565 CE",
        "approximate": false
      },
      "significance": "How much of an empire could Justinian put back together?",
      "learningOutcome": "Justinian gathered Roman law into books, rebuilt a capital landmark and sent armies west. Holding distant territory stretched the people and resources behind those achievements.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh58.story1",
          "heading": "A church rises from ashes",
          "purpose": "Introduce the emperor’s rebuilding effort through a contemporary description of light.",
          "modules": [
            {
              "id": "module.wh58.story1",
              "type": "prose",
              "body": "Look up from the floor of a church in Constantinople, the city now called Istanbul. Light pours in through a ring of windows. Above them floats a dome so big that the writer Procopius imagined a golden chain hanging it from the sky.\n\nThis was the new church Emperor Justinian ordered after a revolt in 532 CE left the old one in ashes. It opened in December 537.",
              "claimIds": [
                "claim.wh58.story1"
              ],
              "sourceIds": [
                "source.wh58.ref1",
                "source.wh58.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh58.story2",
          "heading": "Holding up the dome",
          "purpose": "Trace how the builders fitted a circle to a square and why they had to return.",
          "modules": [
            {
              "id": "module.wh58.story2",
              "type": "prose",
              "body": "The church was called Hagia Sophia, or Holy Wisdom. Its builders faced a puzzle. How could a round dome more than 30 meters across sit on a square?\n\nFour huge arches stood on four stone supports. Between the arches, curved triangles widened as they rose until their top edges formed a circle. The dome rested on that rim, leaving the floor below wide open.\n\nEarthquakes cracked the dome. Part of it fell in 558. By 562 the builders had raised a higher, steeper one.",
              "claimIds": [
                "claim.wh58.story2"
              ],
              "sourceIds": [
                "source.wh58.ref1",
                "source.wh58.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh58.story3",
          "heading": "Fifty books of law",
          "purpose": "Show what a team of editors could do for a judge faced with conflicting advice.",
          "modules": [
            {
              "id": "module.wh58.story3",
              "type": "prose",
              "body": "Suppose you borrow a jar of aged wine. Can you pay back the same amount of cheaper new wine? Roman lawyers had spent centuries writing about disputes like this. Sometimes two experts gave different answers.\n\nWhile the church was going up, a lawyer named Tribonian led a team that compared those opinions, cut repetitions and worked to settle disagreements. In 533 Justinian issued the [[Digest]], fifty books arranged by subject. A judge could turn straight to Book 12 for the wine dispute.",
              "claimIds": [
                "claim.wh58.story3"
              ],
              "sourceIds": [
                "source.wh58.ref2",
                "source.wh58.ref5",
                "source.wh58.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh58.story4",
          "heading": "The armies move west",
          "purpose": "Follow the reversal at the very gate through which the imperial army entered Rome.",
          "modules": [
            {
              "id": "module.wh58.story4",
              "type": "prose",
              "body": "Justinian ruled the eastern Roman Empire. He also wanted lands that Rome had once ruled in the west. In 533 he sent his general Belisarius to North Africa. After defeating the Vandals there, Belisarius went on to fight the Goths in Italy.\n\nOn December 9, 536, his troops marched into Rome at the invitation of people in the city. As they entered one gate, the Goths left through another. Ten years later, after a siege that left people starving, the Goths came back through the very gate Belisarius had used.",
              "claimIds": [
                "claim.wh58.story4"
              ],
              "sourceIds": [
                "source.wh58.ref3",
                "source.wh58.ref7",
                "source.wh58.ref8"
              ]
            },
            {
              "id": "module.wh58.evidence",
              "type": "knowledge",
              "eyebrow": "Why send the keys twice?",
              "title": "Why send the keys twice?",
              "body": "Find the two years when a general sent keys to Justinian. What must have happened in between? Imagine a judge hearing the wine dispute in both years. Which part of the editors’ work could the judge skip?",
              "items": [
                {
                  "label": "533 · Book 12",
                  "detail": "The editors kept a rule from the lawyer Pomponius. Borrowers must return wine just as good as the wine they borrowed, even if nobody mentioned quality."
                },
                {
                  "label": "547 · Rome",
                  "detail": "The historian Procopius says Belisarius returned to Rome. His soldiers patched the walls. Boats brought food up the river. Once the new gates were in place, he sent their keys to Justinian."
                },
                {
                  "label": "552 · Rome",
                  "detail": "Procopius reports that another general, Narses, took Rome from the Goths and sent the emperor the keys to its gates."
                }
              ],
              "sourceIds": [
                "source.wh58.ref5",
                "source.wh58.ref6",
                "source.wh58.ref7",
                "source.wh58.ref8"
              ],
              "claimIds": [
                "claim.wh58.clue1",
                "claim.wh58.clue2",
                "claim.wh58.clue3",
                "claim.wh58.finding"
              ]
            },
            {
              "id": "module.wh58.finding",
              "type": "prose",
              "body": "The Goths had taken Rome back between the two deliveries. Procopius says some guards who had gone unpaid for years let them in. We can’t tell from that report why their pay was missing. Justinian needed another army to recover Rome. A judge could use the same entry in Book 12 both times without sorting through centuries of opinions again.",
              "sourceIds": [
                "source.wh58.ref5",
                "source.wh58.ref6",
                "source.wh58.ref7",
                "source.wh58.ref8"
              ],
              "claimIds": [
                "claim.wh58.clue1",
                "claim.wh58.clue2",
                "claim.wh58.clue3",
                "claim.wh58.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh58.story5",
          "heading": "Holding what he won",
          "purpose": "Use the transfer of officers to show the cost of defending distant lands at the same time.",
          "modules": [
            {
              "id": "module.wh58.story5",
              "type": "prose",
              "body": "Why was it so hard to hold on to Rome? Even before the Goths took the city back, Justinian had to choose where to send his best commanders.\n\nIn 540, while the war in Italy still raged, fighting broke out again in the east with Sasanian Iran. Justinian called Belisarius back from Italy. The next spring he sent the general and his officers east. Soldiers fighting there could hardly defend an Italian city at the same time.",
              "claimIds": [
                "claim.wh58.story5"
              ],
              "sourceIds": [
                "source.wh58.ref3",
                "source.wh58.ref7",
                "source.wh58.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh58.think",
          "heading": "Your turn",
          "purpose": "The editors compared older advice and worked out which rules judges should follow.",
          "modules": [
            {
              "id": "module.wh58.think1",
              "type": "prompt",
              "promptId": "prompt.wh58.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh58.think2",
              "type": "prompt",
              "promptId": "prompt.wh58.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh58.word1",
          "label": "Digest",
          "kind": "word",
          "primarySectionId": "section.wh58.story3",
          "definition": "The fifty books of Roman legal advice compiled under Justinian.",
          "gloss": "collection of Roman legal opinions",
          "featured": true,
          "claimIds": [
            "claim.wh58.story3"
          ],
          "sourceIds": [
            "source.wh58.ref2",
            "source.wh58.ref5",
            "source.wh58.ref6"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh58.story1",
        "section.wh58.story2",
        "section.wh58.story3",
        "section.wh58.story4",
        "section.wh58.story5",
        "section.wh58.think"
      ],
      "claimIds": [
        "claim.wh58.story1",
        "claim.wh58.story2",
        "claim.wh58.story3",
        "claim.wh58.story4",
        "claim.wh58.story5",
        "claim.wh58.clue1",
        "claim.wh58.clue2",
        "claim.wh58.clue3",
        "claim.wh58.finding"
      ],
      "sourceIds": [
        "source.wh58.ref1",
        "source.wh58.ref4",
        "source.wh58.ref2",
        "source.wh58.ref5",
        "source.wh58.ref6",
        "source.wh58.ref3",
        "source.wh58.ref7",
        "source.wh58.ref8"
      ],
      "mediaIds": [
        "media.wh58.hero"
      ],
      "promptIds": [
        "prompt.wh58.read",
        "prompt.wh58.apply"
      ],
      "heroMediaId": "media.wh58.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "Much of Justinian’s church survives, though its first dome partly collapsed in 558. The painter imagines the workers and their positions high inside the brickwork."
    }
  ],
  "claims": [
    {
      "id": "claim.wh58.story1",
      "statement": "Justinian ordered a new church in Constantinople after the Nika revolt of 532 destroyed its predecessor.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref1",
        "source.wh58.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh58.story2",
      "statement": "After the dome of Hagia Sophia partly collapsed in 558, builders raised a higher dome by 562.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref1",
        "source.wh58.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh58.story3",
      "statement": "In 533 Justinian issued the Digest, fifty books of selected Roman legal opinions edited by a team led by Tribonian.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref2",
        "source.wh58.ref5",
        "source.wh58.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh58.story4",
      "statement": "In 536 Belisarius entered Rome through the Asinarian Gate, where the Goths later entered the city during the siege of 546.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref3",
        "source.wh58.ref7",
        "source.wh58.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh58.story5",
      "statement": "In spring 541 Justinian sent Belisarius and officers who had served in Italy to fight the Persians in the east.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref3",
        "source.wh58.ref7",
        "source.wh58.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh58.clue1",
      "statement": "533 · Book 12 — The editors kept a rule from the lawyer Pomponius. Borrowers must return wine just as good as the wine they borrowed, even if nobody mentioned quality.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref5",
        "source.wh58.ref6",
        "source.wh58.ref7",
        "source.wh58.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh58.clue2",
      "statement": "547 · Rome — The historian Procopius says Belisarius returned to Rome. His soldiers patched the walls. Boats brought food up the river. Once the new gates were in place, he sent their keys to Justinian.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref5",
        "source.wh58.ref6",
        "source.wh58.ref7",
        "source.wh58.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh58.clue3",
      "statement": "552 · Rome — Procopius reports that another general, Narses, took Rome from the Goths and sent the emperor the keys to its gates.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref5",
        "source.wh58.ref6",
        "source.wh58.ref7",
        "source.wh58.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh58.finding",
      "statement": "The Goths had taken Rome back between the two deliveries. Procopius says some guards who had gone unpaid for years let them in. We can’t tell from that report why their pay was missing. Justinian needed another army to recover Rome. A judge could use the same entry in Book 12 both times without sorting through centuries of opinions again.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref5",
        "source.wh58.ref6",
        "source.wh58.ref7",
        "source.wh58.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh58.ref1",
      "title": "Hagia Sophia, 532–37 - The Metropolitan Museum of Art",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/essays/hagia-sophia-532-37",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Emma Wegner, opening five paragraphs. The name, Nika fire, inauguration on December 27, 537, span, arches and higher dome of 562.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh58.ref2",
      "title": "Corpus Juris Civilis: The Justinian Law Code",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/Corpus_Juris_Civilis/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Mark Cartwright, A New Law Code and Content, especially the Digestum entry. Editing earlier opinions, organization by subject and intended court use.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh58.ref3",
      "title": "Justinian I",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/Justinian_I/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Will Wyeth, introduction, Justinian & the Vandals and The Gothic War & Totila. North African expedition of 533–534, Italian campaign and competing demands of the Sasanian war.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh58.ref4",
      "title": "St. Sophia, Constantinople",
      "publisher": "St. Sophia, Constantinople",
      "url": "https://projects.mcah.columbia.edu/courses/medmil/pages/non-mma-pages/text_links/procopius",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Columbia University, Procopius, Buildings I.1.23 ff., on four piers, arches, windows and triangles, notes 96–98. The Rebuilding of St. Sophia includes Agathias V.9.2–5 on brick and mortar and the steeper dome, Theophanes AM 6051 on damage and notes 106 and 110 on the dates."
    },
    {
      "id": "source.wh58.ref5",
      "title": "Constitutio Tanta de confirmatione Digestorum",
      "publisher": "Constitutio Tanta de confirmatione Digestorum",
      "url": "https://droitromain.univ-grenoble-alpes.fr/Corpus/confirmatio.htm",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Université Grenoble Alpes, Justinian, December 16, 533, preamble and §§1, 5–7, 9. Tribonian’s commission, fifty books of selections, division by subject and the names of collaborators."
    },
    {
      "id": "source.wh58.ref6",
      "title": "Digesta Iustiniani, Liber 12",
      "publisher": "Digesta Iustiniani, Liber 12",
      "url": "https://droitromain.univ-grenoble-alpes.fr/Corpus/d-12.htm",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Université Grenoble Alpes, Digest 12.1.3, Pomponius, Ad Sabinum 27. A loan of goods requires repayment in goods of the same kind and quality even without an explicit quality term. The example contrasts inferior new wine with old."
    },
    {
      "id": "source.wh58.ref7",
      "title": "Procopius, History of the Wars",
      "publisher": "Procopius, History of the Wars",
      "url": "https://topostext.org/work/666",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. ToposText, H. B. Dewing translation. II.14.7–9 and VI.22.17–21 on the eastern command, V.14.14 and VII.17–20 on the gates and famine, VII.24.1–34 on repairs, food and keys, VII.36.7–16 on unpaid guards, VIII.33 on Narses and the keys."
    },
    {
      "id": "source.wh58.ref8",
      "title": "Procopius and Thucydides: Defining the Gothic War Year",
      "publisher": "Procopius and Thucydides: Defining the Gothic War Year",
      "url": "https://journals.akademicka.pl/cc/article/download/5504/5120",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Brian Croke, Classica Cracoviensia 26 (2023), pp. 41–42, 53–54, 67–71, 78–79 and 126–127. The invitation into Rome in 536, Persian war in 540, Gothic capture in December 546, imperial return in 547 and the next Gothic capture."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh58.read",
      "lessonId": "lesson.byzantium.justinian-law-and-empire",
      "kind": "supported-selection",
      "required": true,
      "question": "What made it hard to hold the land Justinian won in Italy?",
      "hint": "Look again at “Holding what he won”.",
      "explanation": "Soldiers sent east could hardly defend an Italian city at the same time.",
      "options": [
        {
          "label": "The lawyers needed soldiers to sort Roman laws.",
          "feedback": "Look again at “Holding what he won”. What happens to the defense of Italy when soldiers leave?",
          "id": "option.wh58.choice2"
        },
        {
          "label": "The Goths had already taken Constantinople.",
          "feedback": "Look again at “Holding what he won”. What happens to the defense of Italy when soldiers leave?",
          "id": "option.wh58.choice3"
        },
        {
          "label": "Another war in the east needed soldiers too.",
          "feedback": "Soldiers sent east could hardly defend an Italian city at the same time.",
          "id": "option.wh58.choice1"
        }
      ],
      "bestOptionId": "option.wh58.choice1"
    },
    {
      "id": "prompt.wh58.apply",
      "lessonId": "lesson.byzantium.justinian-law-and-empire",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A judge reads two Roman writers who disagree about a debt. Why might she reach for the Digest?",
      "hint": "Look again at “Fifty books of law”. What did Justinian’s team do when writers disagreed?",
      "explanation": "The editors compared older advice and worked out which rules judges should follow."
    }
  ],
  "cards": [
    {
      "id": "card.wh58.story",
      "title": "Hagia Sophia’s Second Dome",
      "category": "place",
      "cardClass": "masterwork",
      "date": {
        "startYear": 527,
        "endYear": 565,
        "display": "527–565 CE",
        "approximate": false
      },
      "place": "Constantinople, North Africa and Italy",
      "significance": "After part of the first dome fell, builders raised a steeper one over the same great hall.",
      "revealTitle": "Hagia Sophia’s Second Dome",
      "revealBody": "You found two deliveries of keys in the story of Rome. Hagia Sophia had two opening ceremonies under Justinian, too. At the second, in 562, visitors could look up at a dome with a different shape.",
      "depictionLabel": "Reconstruction · Hagia Sophia’s Second Dome",
      "facts": [
        "Hagia Sophia means Holy Wisdom.",
        "A ring of windows helped the first dome seem to float above the church.",
        "The curved triangles between the arches widen from a point at the bottom to an arc at the top.",
        "Isidore the Younger and his team studied the surviving masonry before changing the design."
      ],
      "lessonIds": [
        "lesson.byzantium.justinian-law-and-empire"
      ],
      "sourceIds": [
        "source.wh58.ref1",
        "source.wh58.ref4",
        "source.wh58.ref2",
        "source.wh58.ref5",
        "source.wh58.ref6",
        "source.wh58.ref3",
        "source.wh58.ref7",
        "source.wh58.ref8"
      ],
      "mediaId": "media.wh58.hero",
      "unlockLessonId": "lesson.byzantium.justinian-law-and-empire",
      "recallPrompt": "How did builders turn four corners into a circle high above the church floor?"
    }
  ],
  "media": [
    {
      "id": "media.wh58.hero",
      "locator": mediaLocator('media.wh58.hero'),
      "alt": "Workers stand high on scaffolding inside a vast curving brick dome lit by daylight.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Hagia Sophia’s Second Dome",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh58.ref1",
        "source.wh58.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/byzantium-justinian-law-and-empire.md#image-lifecycle"
    }
  ]
};
