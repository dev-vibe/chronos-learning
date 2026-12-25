import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh87Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.disease.black-death",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Black Death Across Connected Worlds",
      "masthead": "c. 1330–1353 CE",
      "place": "Central Asia and Europe",
      "chronology": {
        "startYear": 1330,
        "endYear": 1353,
        "display": "c. 1330–1353 CE",
        "approximate": true
      },
      "significance": "Could a graveyard in Central Asia help explain deaths in Europe years later?",
      "learningOutcome": "DNA links this outbreak to the Black Death, while local landscapes show how differently communities experienced the disaster.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh87.story1",
          "heading": "Two crowded years",
          "purpose": "Use one man’s gravestone to spot a crisis in his community.",
          "modules": [
            {
              "id": "module.wh87.story1",
              "type": "prose",
              "body": "Imagine a stonecutter tapping out a man’s name beside a cross. The name was Sanmaq. His gravestone, carved in Syriac, gives the date in two ways. One counts years, and the other names an animal. Sanmaq died in the Year of the Tiger, in 1338.\n\nHis stone came from Kara-Djigach, west of Lake Issyk-Kul in what is now Kyrgyzstan. There and at nearby Burana, an extraordinary number of gravestones bear dates from 1338 and 1339. Sanmaq’s stone even gives a cause of death, [[pestilence]].",
              "claimIds": [
                "claim.wh87.story1"
              ],
              "sourceIds": [
                "source.wh87.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh87.story2",
          "heading": "A name for the illness",
          "purpose": "Work out what ancient teeth can add to the words on a stone.",
          "modules": [
            {
              "id": "module.wh87.story2",
              "type": "prose",
              "body": "Which disease had struck the valley? Several deadly illnesses could fit that one word.\n\nNearly seven centuries later, scientists examined teeth from seven people buried in the two cemeteries. Inside three teeth, all from Kara-Djigach, they found fragments of DNA belonging to the bacteria that cause plague.\n\nThat settled one question about Sanmaq’s community. A much bigger question remained. How closely was this outbreak related to one that struck thousands of miles away?",
              "claimIds": [
                "claim.wh87.story2"
              ],
              "sourceIds": [
                "source.wh87.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh87.story3",
          "heading": "A family tree for plague",
          "purpose": "Follow small differences in bacterial DNA from Central Asia to Europe.",
          "modules": [
            {
              "id": "module.wh87.story3",
              "type": "prose",
              "body": "As bacteria multiply, tiny changes sometimes creep into their DNA. Later generations can inherit those changes. Scientists use the pattern of shared changes to draw a family tree.\n\nThey compared plague DNA from the valley with plague DNA from people buried in Europe, including London. The valley bacteria sat at a fork where four branches began. One led to the bacteria behind the Black Death, the wave of plague that swept through Europe in the late 1340s.",
              "claimIds": [
                "claim.wh87.story3"
              ],
              "sourceIds": [
                "source.wh87.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh87.story4",
          "heading": "Gaps along the roads",
          "purpose": "Identify the missing evidence between two outbreaks eight years apart.",
          "modules": [
            {
              "id": "module.wh87.story4",
              "type": "prose",
              "body": "Eight years separate Sanmaq’s death from reports of plague around the Black Sea in 1346. How did the disease get so far west?\n\nMerchants traded across Central Asia. Farther west, ships carried grain from Black Sea ports to Italy. Plague could travel with that traffic. But which road did it take to the Black Sea? The family tree gives no directions.\n\nImagine finding a grave halfway along one road, dated to 1342. A close match in plague DNA could put the disease there during those missing years.",
              "claimIds": [
                "claim.wh87.story4"
              ],
              "sourceIds": [
                "source.wh87.ref1",
                "source.wh87.ref2"
              ]
            },
            {
              "id": "module.wh87.evidence",
              "type": "knowledge",
              "eyebrow": "Whose tooth was it?",
              "title": "Whose tooth was it?",
              "body": "Make two lists. In one, write what we know about Sanmaq himself. In the other, write what we know about people buried near him. Where does the DNA belong? Try explaining Sanmaq’s death without moving a clue from one list to the other.",
              "items": [
                {
                  "label": "The stone",
                  "detail": "Sanmaq’s name appears on a stone from the sudden rise in burials in 1338–1339."
                },
                {
                  "label": "The seven people",
                  "detail": "Five came from Kara-Djigach and two from Burana. The researchers checked the stones. Sanmaq’s marker belonged to none of the seven."
                },
                {
                  "label": "The branch",
                  "detail": "The plague DNA reconstructed from two Kara-Djigach burials differed by just two DNA letters from the version found in five European Black Death victims."
                }
              ],
              "sourceIds": [
                "source.wh87.ref1"
              ],
              "claimIds": [
                "claim.wh87.clue1",
                "claim.wh87.clue2",
                "claim.wh87.clue3",
                "claim.wh87.finding"
              ]
            },
            {
              "id": "module.wh87.finding",
              "type": "prose",
              "body": "Move the claim from one man to his community. Plague DNA from other people buried at Kara-Djigach links the local outbreak to the Black Death in Europe. The date makes plague a plausible cause of Sanmaq’s death, but his own tooth was never part of the study.",
              "sourceIds": [
                "source.wh87.ref1"
              ],
              "claimIds": [
                "claim.wh87.clue1",
                "claim.wh87.clue2",
                "claim.wh87.clue3",
                "claim.wh87.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh87.story5",
          "heading": "The record in the lakes",
          "purpose": "Compare what happened to farming in two parts of Europe after the Black Death.",
          "modules": [
            {
              "id": "module.wh87.story5",
              "type": "prose",
              "body": "What happened when it was time to sow the next crop? A family that had lost several people might have to leave a field empty.\n\nEach year, pollen from flowering grain settled into lakes. Layers of mud preserved it. After the Black Death, the record shows a steep drop in grain growing in the uplands of southern Sweden. In parts of Poland, farmers kept growing grain.\n\nFarmers could also switch to raising animals. A drop in grain pollen tells us about fields. We still need other records to count the people who died.",
              "claimIds": [
                "claim.wh87.story5"
              ],
              "sourceIds": [
                "source.wh87.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh87.think",
          "heading": "Your turn",
          "purpose": "A date and a close match might put the disease at another stop along a possible route.",
          "modules": [
            {
              "id": "module.wh87.think1",
              "type": "prompt",
              "promptId": "prompt.wh87.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh87.think2",
              "type": "prompt",
              "promptId": "prompt.wh87.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh87.word1",
          "label": "pestilence",
          "kind": "word",
          "primarySectionId": "section.wh87.story1",
          "definition": "A disease spreading through a community and killing many people.",
          "gloss": "a deadly outbreak",
          "featured": true,
          "claimIds": [
            "claim.wh87.story1"
          ],
          "sourceIds": [
            "source.wh87.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh87.story1",
        "section.wh87.story2",
        "section.wh87.story3",
        "section.wh87.story4",
        "section.wh87.story5",
        "section.wh87.think"
      ],
      "claimIds": [
        "claim.wh87.story1",
        "claim.wh87.story2",
        "claim.wh87.story3",
        "claim.wh87.story4",
        "claim.wh87.story5",
        "claim.wh87.clue1",
        "claim.wh87.clue2",
        "claim.wh87.clue3",
        "claim.wh87.finding"
      ],
      "sourceIds": [
        "source.wh87.ref1",
        "source.wh87.ref2"
      ],
      "mediaIds": [
        "media.wh87.hero"
      ],
      "promptIds": [
        "prompt.wh87.read",
        "prompt.wh87.apply"
      ],
      "heroMediaId": "media.wh87.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined stonecutter at work in the Chüy Valley, in the foothills of the Tian Shan, around 1338."
    }
  ],
  "claims": [
    {
      "id": "claim.wh87.story1",
      "statement": "At Kara-Djigach, Sanmaq’s gravestone records a death from pestilence in the Year of the Tiger, dated to 1338.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh87.story2",
      "statement": "Teeth from three people buried at Kara-Djigach contained DNA from the bacterium that causes plague.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh87.story3",
      "statement": "The Kara-Djigach plague strain lies at the common branching point of four lineages, including the one found in European Black Death burials.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh87.story4",
      "statement": "The outbreak at Kara-Djigach in 1338 preceded recorded plague outbreaks around the Black Sea in 1346 by eight years.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref1",
        "source.wh87.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh87.story5",
      "statement": "Pollen records indicate a decline in grain growing in southern Sweden’s uplands while cultivation continued in parts of Poland.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh87.clue1",
      "statement": "The stone — Sanmaq’s name appears on a stone from the sudden rise in burials in 1338–1339.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh87.clue2",
      "statement": "The seven people — Five came from Kara-Djigach and two from Burana. The researchers checked the stones. Sanmaq’s marker belonged to none of the seven.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh87.clue3",
      "statement": "The branch — The plague DNA reconstructed from two Kara-Djigach burials differed by just two DNA letters from the version found in five European Black Death victims.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh87.finding",
      "statement": "Move the claim from one man to his community. Plague DNA from other people buried at Kara-Djigach links the local outbreak to the Black Death in Europe. The date makes plague a plausible cause of Sanmaq’s death, but his own tooth was never part of the study.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh87.ref1",
      "title": "The source of the Black Death in fourteenth-century central Eurasia",
      "publisher": "Nature via PMC, Spyrou and colleagues",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9217749/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Spyrou et al., Fig. 1a–d for locations, dates, three infections and Sanmaq’s inscription. Extended Data Fig. 1d–e distinguishes these stones from sampled burials. Supplementary Information 2 gives the Syriac texts. Methods documents seven teeth. Fig. 2b–c and accompanying text place the valley strain at the split into branches 1–4, two DNA changes from five European genomes. Discussion covers trade and the eight-year gap to 1346.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh87.ref2",
      "title": "Palaeoecological data indicates land-use changes across Europe linked to spatial heterogeneity in mortality during the Black Death pandemic",
      "publisher": "Nature Ecology & Evolution via PMC, Izdebski and colleagues",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8913360/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Izdebski et al., ‘Validity test using Sweden and Poland’ and Fig. 3 compare cereal pollen and historical records. Figs. 4–5 and accompanying text discuss regional variation and shifts to herding. Discussion of cereal imports traces Black Sea grain to Italy in 1347–1348.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh87.read",
      "lessonId": "lesson.disease.black-death",
      "kind": "supported-selection",
      "required": true,
      "question": "How did scientists link deaths near the lake to the Black Death in Europe?",
      "hint": "Look again at “A family tree for plague”.",
      "explanation": "Small differences in the bacteria’s DNA put the two outbreaks on the same family tree.",
      "options": [
        {
          "label": "They compared plague DNA from people buried in both places.",
          "feedback": "Small differences in the bacteria’s DNA put the two outbreaks on the same family tree.",
          "id": "option.wh87.choice1"
        },
        {
          "label": "They found the same words on gravestones in both places.",
          "feedback": "Look again at “A family tree for plague”. What did scientists use to work out the branches of the tree?",
          "id": "option.wh87.choice2"
        },
        {
          "label": "They matched the years when grain growing fell in both places.",
          "feedback": "Look again at “A family tree for plague”. What did scientists use to work out the branches of the tree?",
          "id": "option.wh87.choice3"
        }
      ],
      "bestOptionId": "option.wh87.choice1"
    },
    {
      "id": "prompt.wh87.apply",
      "lessonId": "lesson.disease.black-death",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "How could a dated grave with plague DNA between the lake and Europe help trace a possible route?",
      "hint": "Look again at “Gaps along the roads”. It could help fill a gap because…",
      "explanation": "A date and a close match might put the disease at another stop along a possible route."
    }
  ],
  "cards": [
    {
      "id": "card.wh87.story",
      "title": "Sanmaq’s gravestone",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1330,
        "endYear": 1353,
        "display": "c. 1330–1353 CE",
        "approximate": true
      },
      "place": "Central Asia and Europe",
      "significance": "A name and a date put one life inside an outbreak that scientists could trace across continents.",
      "revealTitle": "Sanmaq’s gravestone",
      "revealBody": "With the dates visible, you can place Sanmaq among the many people buried during two unusually deadly years. His inscription preserves a name that the study of other people’s teeth could never have supplied.",
      "depictionLabel": "Reconstruction · Sanmaq’s gravestone",
      "facts": [
        "The stone names the Year of the Tiger, 1338.",
        "The Syriac words on his stone give pestilence as the cause of death.",
        "Researchers found plague DNA in three other people’s teeth at Kara-Djigach.",
        "Reports of plague around the Black Sea date to 1346."
      ],
      "lessonIds": [
        "lesson.disease.black-death"
      ],
      "sourceIds": [
        "source.wh87.ref1",
        "source.wh87.ref2"
      ],
      "mediaId": "media.wh87.hero",
      "unlockLessonId": "lesson.disease.black-death",
      "recallPrompt": "If you covered up the dates on Sanmaq’s stone, what clue would you lose about the other graves?"
    }
  ],
  "media": [
    {
      "id": "media.wh87.hero",
      "locator": mediaLocator('media.wh87.hero'),
      "alt": "A stonecutter in a blue coat holds a hammer over a chisel beside a cross on a rounded stone. Snowy peaks rise beyond the grassland.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Sanmaq’s gravestone",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh87.ref1"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/disease-black-death.md#image-lifecycle"
    }
  ]
};
