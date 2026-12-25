import type { AuthoredContentModule } from '../assemble';

export const wh116Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.industry.coal-steam-and-factories",
      "status": "draft",
      "legacyAliases": [],
      "title": "Coal, Steam, and Factories",
      "masthead": "c. 1760–1840 CE",
      "place": "Manchester in northern England",
      "chronology": {
        "startYear": 1760,
        "endYear": 1840,
        "display": "c. 1760–1840 CE",
        "approximate": true
      },
      "significance": "What made so many parts of a new way of working fit together here?",
      "learningOutcome": "Cheaper steam power made mills practical in more places. Manchester also had investors, skilled builders, waterways and people looking for wages.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh116.story1",
          "heading": "Two factories on one street",
          "purpose": "A drawing of a street in Manchester shows two factories side by side.",
          "modules": [
            {
              "id": "module.wh116.story1",
              "type": "prose",
              "body": "A drawing of a street in Manchester shows two factories side by side. One made steam engines. Its neighbor made machines for spinning cotton into thread. A mill owner who needed both kinds of machinery could visit the makers on the same walk. How did so many pieces of a new way of working end up in one place?",
              "claimIds": [
                "claim.wh116.story1"
              ],
              "sourceIds": [
                "source.wh116.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh116.story2",
          "heading": "A problem with steam",
          "purpose": "Cooling the cylinder of an early steam engine meant that steam had to heat the metal again on each cycle.",
          "modules": [
            {
              "id": "module.wh116.story2",
              "type": "prose",
              "body": "Part of the answer began with wasted heat. In an early steam engine, steam filled a metal cylinder. Cooling the steam back into water helped the engine make its next stroke. But cooling the cylinder meant the next rush of steam had to warm the metal all over again. That took fuel, stroke after stroke, all day long.",
              "claimIds": [
                "claim.wh116.story2"
              ],
              "sourceIds": [
                "source.wh116.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh116.story3",
          "heading": "Two jobs in separate places",
          "purpose": "James Watt found a way to keep the cylinder hot.",
          "modules": [
            {
              "id": "module.wh116.story3",
              "type": "prose",
              "body": "James Watt found a way to keep the cylinder hot. He sent the steam into another chamber, called a [[condenser]], where it could cool back into water. The engine could now do more work for the same amount of coal. For someone paying for every load of fuel, the savings could make steam power worth buying.",
              "claimIds": [
                "claim.wh116.story3"
              ],
              "sourceIds": [
                "source.wh116.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh116.story4",
          "heading": "A mill by a canal",
          "purpose": "A waterwheel needed water moving fast enough to turn it.",
          "modules": [
            {
              "id": "module.wh116.story4",
              "type": "prose",
              "body": "A waterwheel needed water moving fast enough to turn it. With a steam engine, a cotton mill could run beside the slow water of a canal instead. In Ancoats, a district of Manchester, the Ashton Canal gave boats a route to the mills. A boat could carry heavy loads of coal to feed their engines.",
              "claimIds": [
                "claim.wh116.story4"
              ],
              "sourceIds": [
                "source.wh116.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh116.story5",
          "heading": "Work draws more work",
          "purpose": "Building a mill took investors willing to spend money before any thread was sold.",
          "modules": [
            {
              "id": "module.wh116.story5",
              "type": "prose",
              "body": "Building a mill took investors willing to spend money before any thread was sold. It took skilled people to put machines together and workers willing to run them for wages. Rows of crowded homes grew around the factories. A builder looking for the next place to open a mill could find workers, fuel and even the people who could repair an engine close by.",
              "claimIds": [
                "claim.wh116.story5"
              ],
              "sourceIds": [
                "source.wh116.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh116.think",
          "heading": "Your turn",
          "purpose": "Steam engines needed lots of fuel. Boats could deliver heavy loads of coal right to the mill.",
          "modules": [
            {
              "id": "module.wh116.think1",
              "type": "prompt",
              "promptId": "prompt.wh116.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh116.think2",
              "type": "prompt",
              "promptId": "prompt.wh116.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh116.word1",
          "label": "condenser",
          "kind": "word",
          "primarySectionId": "section.wh116.story3",
          "definition": "A part of an engine that turns steam back into liquid water by cooling it.",
          "gloss": "a chamber that cools steam",
          "featured": true,
          "claimIds": [
            "claim.wh116.story3"
          ],
          "sourceIds": [
            "source.wh116.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh116.story1",
        "section.wh116.story2",
        "section.wh116.story3",
        "section.wh116.story4",
        "section.wh116.story5",
        "section.wh116.think"
      ],
      "claimIds": [
        "claim.wh116.story1",
        "claim.wh116.story2",
        "claim.wh116.story3",
        "claim.wh116.story4",
        "claim.wh116.story5"
      ],
      "sourceIds": [
        "source.wh116.ref1",
        "source.wh116.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh116.read",
        "prompt.wh116.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh116.story1",
      "statement": "A drawing of a street in Manchester shows two factories side by side.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh116.story2",
      "statement": "Cooling the cylinder of an early steam engine meant that steam had to heat the metal again on each cycle.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh116.story3",
      "statement": "James Watt found a way to keep the cylinder hot.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh116.story4",
      "statement": "A waterwheel needed water moving fast enough to turn it.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh116.story5",
      "statement": "Building a mill took investors willing to spend money before any thread was sold.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh116.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh116.ref1",
      "title": "James Watt and the separate condenser - Science Museum Blog",
      "publisher": "Science Museum",
      "url": "https://blog.sciencemuseum.org.uk/james-watt-and-the-separate-condenser/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Patent title and separate condenser explanation. Describes how fuel was saved. Efficiency alone cannot explain adoption.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh116.ref2",
      "title": "Ancoats: From cotton to cool | Science and Industry Museum",
      "publisher": "Science and Industry Museum",
      "url": "https://blog.scienceandindustrymuseum.org.uk/ancoats-from-cotton-to-cool/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Murrays’ Mill and Peel & Williams drawing. Local firms, canal, housing and machinery. A particular district.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh116.read",
      "lessonId": "lesson.industry.coal-steam-and-factories",
      "kind": "supported-selection",
      "required": true,
      "question": "How did Watt's change save coal?",
      "hint": "Look again at “A problem with steam”.",
      "explanation": "Keeping the cylinder hot saved fuel that had gone into heating it again after every stroke.",
      "options": [
        {
          "label": "The engine could use cold water in place of steam.",
          "feedback": "Look again at “A problem with steam”. Which part needed warming up again in an older engine?",
          "id": "option.wh116.choice2"
        },
        {
          "label": "The engine could turn a waterwheel without heating any water.",
          "feedback": "Look again at “A problem with steam”. Which part needed warming up again in an older engine?",
          "id": "option.wh116.choice3"
        },
        {
          "label": "The engine could cool the steam while keeping the cylinder hot.",
          "feedback": "Keeping the cylinder hot saved fuel that had gone into heating it again after every stroke.",
          "id": "option.wh116.choice1"
        }
      ],
      "bestOptionId": "option.wh116.choice1"
    },
    {
      "id": "prompt.wh116.apply",
      "lessonId": "lesson.industry.coal-steam-and-factories",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Two towns can buy the same engine. Why might a mill owner choose the one beside a canal? Use the story to explain in one or two sentences.",
      "hint": "Look again at “A mill by a canal”. A boat could bring…",
      "explanation": "Steam engines needed lots of fuel. Boats could deliver heavy loads of coal right to the mill."
    }
  ]
};
