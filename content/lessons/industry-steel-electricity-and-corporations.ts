import type { AuthoredContentModule } from '../assemble';

export const wh136Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.industry.steel-electricity-and-corporations",
      "status": "draft",
      "legacyAliases": [],
      "title": "Steel, Electricity, and Corporate Industry",
      "masthead": "c. 1870–1914 CE",
      "place": "Lower Manhattan, New York City",
      "chronology": {
        "startYear": 1870,
        "endYear": 1914,
        "display": "c. 1870–1914 CE",
        "approximate": true
      },
      "significance": "What had to be built before a shopkeeper could simply switch on a light?",
      "learningOutcome": "Electric lighting became a business when teams could make generators, support their weight, run wires under streets and keep power flowing to many customers at once.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh136.story1",
          "heading": "A floor too weak",
          "purpose": "Thomas Edison’s team had found a building for a new electric station on Pearl Street in New York City.",
          "modules": [
            {
              "id": "module.wh136.story1",
              "type": "prose",
              "body": "Thomas Edison’s team had found a building for a new electric station on Pearl Street in New York City. Then came a problem. The floor couldn’t carry the weight of the machinery they planned to put on it. Before they could light a neighborhood, they had to rebuild part of the building.",
              "claimIds": [
                "claim.wh136.story1"
              ],
              "sourceIds": [
                "source.wh136.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh136.story2",
          "heading": "Building on Pearl Street",
          "purpose": "A shopkeeper who wanted electric light could hardly be expected to put a huge engine behind the counter.",
          "modules": [
            {
              "id": "module.wh136.story2",
              "type": "prose",
              "body": "A shopkeeper who wanted electric light could hardly be expected to put a huge engine behind the counter. Edison’s plan was to make electricity for many customers in one place. Builders put in heavy beams and columns to hold the equipment. In 1882 the Pearl Street station began serving part of lower Manhattan.",
              "claimIds": [
                "claim.wh136.story2"
              ],
              "sourceIds": [
                "source.wh136.ref1",
                "source.wh136.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh136.story3",
          "heading": "Keeping the lamps steady",
          "purpose": "Inside the station, engines turned machines called generators that produced an electric current.",
          "modules": [
            {
              "id": "module.wh136.story3",
              "type": "prose",
              "body": "Inside the station, engines turned machines called [[generators]] that produced an electric current. Someone had to watch the controls as customers switched lamps on and off. One operator later described colored warning lights. They warned the crew when the voltage, the electrical push that drove current through the wires, got too high or too low.",
              "claimIds": [
                "claim.wh136.story3"
              ],
              "sourceIds": [
                "source.wh136.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh136.story4",
          "heading": "A factory for wires",
          "purpose": "Electricity also needed a path to each shop.",
          "modules": [
            {
              "id": "module.wh136.story4",
              "type": "prose",
              "body": "Electricity also needed a path to each shop. A separate company made the parts that carried the current underground. It wrapped the conductors in material that kept electricity from taking a dangerous shortcut. Other companies made the lamps and machines. All those factories had to turn out parts that worked together.",
              "claimIds": [
                "claim.wh136.story4"
              ],
              "sourceIds": [
                "source.wh136.ref2",
                "source.wh136.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh136.story5",
          "heading": "At the shop counter",
          "purpose": "Somewhere under the street a connection breaks, and a whole row of shops goes dark.",
          "modules": [
            {
              "id": "module.wh136.story5",
              "type": "prose",
              "body": "Now picture a shopkeeper turning a switch. Light fills the room. Somewhere under the street a connection breaks, and a whole row of shops goes dark. Installing a new lamp in every shop would do nothing to help. What looked like a single invention hanging from the ceiling depended on a neighborhood of machines, skilled workers and businesses.",
              "claimIds": [
                "claim.wh136.story5"
              ],
              "sourceIds": [
                "source.wh136.ref1",
                "source.wh136.ref2",
                "source.wh136.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh136.think",
          "heading": "Your turn",
          "purpose": "I’d check the lamp or wires in that shop because the station is still supplying the neighbors.",
          "modules": [
            {
              "id": "module.wh136.think1",
              "type": "prompt",
              "promptId": "prompt.wh136.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh136.think2",
              "type": "prompt",
              "promptId": "prompt.wh136.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh136.word1",
          "label": "generators",
          "kind": "word",
          "primarySectionId": "section.wh136.story3",
          "definition": "At Pearl Street, engines turned these machines to produce electric current.",
          "gloss": "machines that make electricity",
          "featured": true,
          "claimIds": [
            "claim.wh136.story3"
          ],
          "sourceIds": [
            "source.wh136.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh136.story1",
        "section.wh136.story2",
        "section.wh136.story3",
        "section.wh136.story4",
        "section.wh136.story5",
        "section.wh136.think"
      ],
      "claimIds": [
        "claim.wh136.story1",
        "claim.wh136.story2",
        "claim.wh136.story3",
        "claim.wh136.story4",
        "claim.wh136.story5"
      ],
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref2",
        "source.wh136.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh136.read",
        "prompt.wh136.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh136.story1",
      "statement": "Thomas Edison’s team had found a building for a new electric station on Pearl Street in New York City.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh136.story2",
      "statement": "A shopkeeper who wanted electric light could hardly be expected to put a huge engine behind the counter.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh136.story3",
      "statement": "Inside the station, engines turned machines called generators that produced an electric current.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh136.story4",
      "statement": "Electricity also needed a path to each shop.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref2",
        "source.wh136.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh136.story5",
      "statement": "Somewhere under the street a connection breaks, and a whole row of shops goes dark.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref2",
        "source.wh136.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh136.ref1",
      "title": "PEARL STREET CENTRAL STATION",
      "publisher": "Thomas A. Edison Papers, Rutgers University",
      "url": "https://edison.rutgers.edu/images/archive/innovations/EL/PearlStreetHeadnote.pdf#page=4",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Pearl Street Central Station, pp. 423–424, Lieb recollection and dynamo room. Structural limits, machines and voltage controls. Includes later changes.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh136.ref2",
      "title": "EDISON’S MANUFACTURING OPERATIONS",
      "publisher": "Thomas A. Edison Papers, Rutgers University",
      "url": "https://edison.rutgers.edu/images/archive/innovations/EL/ManufacturingShopsHeadnote.pdf#page=6",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Electric Tube Company, opening paragraph. Manufacture of underground conductors for New York. Corporate records.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh136.ref3",
      "title": "Edison's Electric Lighting System - Thomas Edison National Historical Park (U.S. National Park Service)",
      "publisher": "US National Park Service",
      "url": "https://www.nps.gov/edis/year-of-innovation-jan.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Electric lighting system, first central stations. Scale of Edison's companies. Short institutional overview.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh136.read",
      "lessonId": "lesson.industry.steel-electricity-and-corporations",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Edison’s team need a big building on Pearl Street?",
      "hint": "Look again at “Building on Pearl Street”. What did the new beams and columns have to support?",
      "explanation": "A central station let many shops share the machinery needed to produce electricity.",
      "options": [
        {
          "label": "Every shopkeeper had to bring lamps there to light them.",
          "feedback": "Look again at “Building on Pearl Street”. What did the new beams and columns have to support?",
          "id": "option.wh136.choice2"
        },
        {
          "label": "Each lamp needed a separate engine at the station.",
          "feedback": "Look again at “Building on Pearl Street”. What did the new beams and columns have to support?",
          "id": "option.wh136.choice3"
        },
        {
          "label": "One set of heavy machines could supply many customers.",
          "feedback": "A central station let many shops share the machinery needed to produce electricity.",
          "id": "option.wh136.choice1"
        }
      ],
      "bestOptionId": "option.wh136.choice1"
    },
    {
      "id": "prompt.wh136.apply",
      "lessonId": "lesson.industry.steel-electricity-and-corporations",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine one shop goes dark while every shop next door stays lit. Where would you look first for trouble, and why?",
      "hint": "Look again at “At the shop counter”. Which parts do all the shops share?",
      "explanation": "I’d check the lamp or wires in that shop because the station is still supplying the neighbors."
    }
  ]
};
