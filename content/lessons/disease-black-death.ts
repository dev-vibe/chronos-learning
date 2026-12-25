import type { AuthoredContentModule } from '../assemble';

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
          "purpose": "In a cemetery near Lake Issyk Kul in Central Asia, a strange thing happened to the dates on the gravestones.",
          "modules": [
            {
              "id": "module.wh87.story1",
              "type": "prose",
              "body": "In a cemetery near Lake Issyk Kul in Central Asia, a strange thing happened to the dates on the gravestones. Many more stones than usual bore dates that fell in just two years, 1338 and 1339. Some families had even left a word for what killed their relatives. It meant something like [[pestilence]], a deadly outbreak of disease.",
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
          "purpose": "Researchers recovered DNA from plague bacteria in teeth from burials near Lake Issyk Kul.",
          "modules": [
            {
              "id": "module.wh87.story2",
              "type": "prose",
              "body": "Several diseases could fit that description. Centuries later, scientists found a much more precise record inside the teeth of people buried there. Tiny traces of DNA belonged to the bacteria that cause plague. Now the researchers could compare the illness at the lake with outbreaks in other places.",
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
          "purpose": "Small differences in DNA let scientists sort the bacteria into branches of a family tree.",
          "modules": [
            {
              "id": "module.wh87.story3",
              "type": "prose",
              "body": "Small differences in DNA let scientists sort the bacteria into branches of a family tree. The plague at the lake sat right where several branches split apart. One led to victims of the Black Death, the terrible wave of plague that swept through Europe in the late 1340s.",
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
          "purpose": "Merchants carried goods across Central Asia.",
          "modules": [
            {
              "id": "module.wh87.story4",
              "type": "prose",
              "body": "Merchants carried goods across Central Asia. Ships linked Black Sea ports to the Mediterranean. Disease could travel those routes too. A family tree gives us relatives, though, and what we need to trace a journey is a series of stops. We still lack many of the graves in between.",
              "claimIds": [
                "claim.wh87.story4"
              ],
              "sourceIds": [
                "source.wh87.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh87.story5",
          "heading": "The record in the lakes",
          "purpose": "Across Europe, pollen from grain crops settled into lake mud year after year.",
          "modules": [
            {
              "id": "module.wh87.story5",
              "type": "prose",
              "body": "Across Europe, pollen from grain crops settled into lake mud year after year. In parts of Sweden, far less grain grew after the plague struck. In parts of Poland cultivation continued. When whole families died, fields could go untended. War could also empty a farm. The pollen can tell us where farming changed most sharply, even when we have no count of the dead.",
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
        "claim.wh87.story5"
      ],
      "sourceIds": [
        "source.wh87.ref1",
        "source.wh87.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh87.read",
        "prompt.wh87.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh87.story1",
      "statement": "In a cemetery near Lake Issyk Kul in Central Asia, a strange thing happened to the dates on the gravestones.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh87.story2",
      "statement": "Researchers recovered DNA from plague bacteria in teeth from burials near Lake Issyk Kul.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh87.story3",
      "statement": "Small differences in DNA let scientists sort the bacteria into branches of a family tree.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh87.story4",
      "statement": "Merchants carried goods across Central Asia.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh87.story5",
      "statement": "Across Europe, pollen from grain crops settled into lake mud year after year.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh87.ref2"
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
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Figures 1 and 2b, cemetery dates and genome placement. Ancestral relationship among sampled strains. Unsampled routes remain possible.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh87.ref2",
      "title": "Palaeoecological data indicates land-use changes across Europe linked to spatial heterogeneity in mortality during the Black Death pandemic",
      "publisher": "Nature Ecology & Evolution via PMC, Izdebski and colleagues",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8913360/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Regional testing against Sweden and Poland. Independent landscape evidence of varied disruption. Land use is an indirect measure.",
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
  ]
};
