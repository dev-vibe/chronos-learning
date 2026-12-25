import type { AuthoredContentModule } from '../assemble';

export const wh164Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.rights.civil-rights-and-global-freedom-struggles",
      "status": "draft",
      "legacyAliases": [],
      "title": "Civil Rights and Global Freedom Struggles",
      "masthead": "c. 1945–1975 CE",
      "place": "The United States and Australia",
      "chronology": {
        "startYear": 1945,
        "endYear": 1975,
        "display": "c. 1945–1975 CE",
        "approximate": true
      },
      "significance": "How did a protest about American bus travel end up at an Australian pool gate?",
      "learningOutcome": "Activists borrowed a tactic across oceans. They used it to expose different rules about who could enter an ordinary public place.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh164.story1",
          "heading": "Back at the pool",
          "purpose": "In February 1965 a bus full of university students came back to Moree, a town in Australia.",
          "modules": [
            {
              "id": "module.wh164.story1",
              "type": "prose",
              "body": "In February 1965 a bus full of university students came back to Moree, a town in Australia. They picked up Aboriginal children and headed straight for the swimming pool. They’d already been there once. This time they wanted to see whether the children could still get through the gate once the visitors left.",
              "claimIds": [
                "claim.wh164.story1"
              ],
              "sourceIds": [
                "source.wh164.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh164.story2",
          "heading": "A ride across state lines",
          "purpose": "Four years earlier, in the United States, Black and white passengers had set out on buses together.",
          "modules": [
            {
              "id": "module.wh164.story2",
              "type": "prose",
              "body": "Four years earlier, in the United States, Black and white passengers had set out on buses together. Courts had ruled against [[segregation]] on journeys between states. In practice, many bus stations in the South still sent Black travelers and white travelers to separate waiting rooms. The passengers meant to test what would happen if they sat down together.",
              "claimIds": [
                "claim.wh164.story2"
              ],
              "sourceIds": [
                "source.wh164.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh164.story3",
          "heading": "A risk at every stop",
          "purpose": "White mobs attacked the Freedom Riders.",
          "modules": [
            {
              "id": "module.wh164.story3",
              "type": "prose",
              "body": "White mobs attacked the Freedom Riders. When violence threatened to end the rides, more people volunteered to take the next bus. Officials who had let the old rules continue faced a choice in public. Would they protect travelers’ rights? Federal authorities finally issued orders against segregation in the bus stations they oversaw.",
              "claimIds": [
                "claim.wh164.story3"
              ],
              "sourceIds": [
                "source.wh164.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh164.story4",
          "heading": "A different rule in Moree",
          "purpose": "The American rides inspired students in Australia, including Aboriginal organizer Charles Perkins.",
          "modules": [
            {
              "id": "module.wh164.story4",
              "type": "prose",
              "body": "The American rides inspired students in Australia, including Aboriginal organizer Charles Perkins. They traveled through New South Wales to draw attention to unfair treatment. In Moree the town itself had a rule keeping Aboriginal people out of the pool. A promise of entry during one visit was easy to take back.",
              "claimIds": [
                "claim.wh164.story4"
              ],
              "sourceIds": [
                "source.wh164.ref2",
                "source.wh164.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh164.story5",
          "heading": "Changing the town rule",
          "purpose": "On the return visit, families and students faced a hostile crowd.",
          "modules": [
            {
              "id": "module.wh164.story5",
              "type": "prose",
              "body": "On the return visit, families and students faced a hostile crowd. After hours of argument, the mayor agreed to remove the rule. The bus could take an idea across a country. The people at that gate had to decide what would make a difference after the bus rolled away.",
              "claimIds": [
                "claim.wh164.story5"
              ],
              "sourceIds": [
                "source.wh164.ref2",
                "source.wh164.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh164.think",
          "heading": "Your turn",
          "purpose": "The US riders tested whether staff would obey a ruling by traveling and sitting together.",
          "modules": [
            {
              "id": "module.wh164.think1",
              "type": "prompt",
              "promptId": "prompt.wh164.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh164.think2",
              "type": "prompt",
              "promptId": "prompt.wh164.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh164.word1",
          "label": "segregation",
          "kind": "word",
          "primarySectionId": "section.wh164.story2",
          "definition": "Here it meant making people use different spaces because of their race.",
          "gloss": "forcing people into separate groups",
          "featured": true,
          "claimIds": [
            "claim.wh164.story2"
          ],
          "sourceIds": [
            "source.wh164.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh164.story1",
        "section.wh164.story2",
        "section.wh164.story3",
        "section.wh164.story4",
        "section.wh164.story5",
        "section.wh164.think"
      ],
      "claimIds": [
        "claim.wh164.story1",
        "claim.wh164.story2",
        "claim.wh164.story3",
        "claim.wh164.story4",
        "claim.wh164.story5"
      ],
      "sourceIds": [
        "source.wh164.ref1",
        "source.wh164.ref2",
        "source.wh164.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh164.read",
        "prompt.wh164.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh164.story1",
      "statement": "In February 1965 a bus full of university students came back to Moree, a town in Australia.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.story2",
      "statement": "Four years earlier, in the United States, Black and white passengers had set out on buses together.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.story3",
      "statement": "White mobs attacked the Freedom Riders.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.story4",
      "statement": "The American rides inspired students in Australia, including Aboriginal organizer Charles Perkins.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref2",
        "source.wh164.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.story5",
      "statement": "On the return visit, families and students faced a hostile crowd.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref2",
        "source.wh164.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh164.ref1",
      "title": "Freedom Rides | The Martin Luther King, Jr. Research and Education Institute",
      "publisher": "kinginstitute.stanford.edu",
      "url": "https://kinginstitute.stanford.edu/freedom-rides",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. US Freedom Rides, opening and court rulings. Explains the federal enforcement problem.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh164.ref2",
      "title": "Moree Baths and Swimming Pool Complex - DCCEEW",
      "publisher": "dcceew.gov.au",
      "url": "https://www.dcceew.gov.au/parks-heritage/heritage/places/national/moree-baths",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Heritage values, American inspiration and council action. Connects the two campaigns explicitly.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh164.ref3",
      "title": "1965 Freedom Ride Blue Plaque Trail | Blue Plaques | Environment and Heritage",
      "publisher": "environment.nsw.gov.au",
      "url": "https://www.environment.nsw.gov.au/topics/heritage/blue-plaques/1965-freedom-ride",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Moree entries February 1965. Reconstructs the return with local families. Commemorative account.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh164.read",
      "lessonId": "lesson.rights.civil-rights-and-global-freedom-struggles",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did the Australian riders return to Moree?",
      "hint": "Look again at “A different rule in Moree”. Think about what might happen after a single visit.",
      "explanation": "A lasting change meant removing the rule that could keep the children out again.",
      "options": [
        {
          "label": "They wanted a separate waiting room at the local bus station.",
          "feedback": "Look again at “A different rule in Moree”. Think about what might happen after a single visit.",
          "id": "option.wh164.choice2"
        },
        {
          "label": "They wanted the town to pay for a new pool.",
          "feedback": "Look again at “A different rule in Moree”. Think about what might happen after a single visit.",
          "id": "option.wh164.choice3"
        },
        {
          "label": "They wanted the children to have lasting access to the pool.",
          "feedback": "A lasting change meant removing the rule that could keep the children out again.",
          "id": "option.wh164.choice1"
        }
      ],
      "bestOptionId": "option.wh164.choice1"
    },
    {
      "id": "prompt.wh164.apply",
      "lessonId": "lesson.rights.civil-rights-and-global-freedom-struggles",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A court opens a waiting room to everyone. Staff keep turning people away. Which ride would help you plan a protest, and why?",
      "hint": "Look again at “A ride across state lines”. Look for the place where the law had already changed.",
      "explanation": "The US riders tested whether staff would obey a ruling by traveling and sitting together."
    }
  ]
};
