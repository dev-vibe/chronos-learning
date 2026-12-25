import type { AuthoredContentModule } from '../assemble';

export const wh129Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.united-states.civil-war-and-emancipation",
      "status": "draft",
      "legacyAliases": [],
      "title": "Civil War, Emancipation, and Reconstruction",
      "masthead": "1861–1877 CE",
      "place": "The United States during the Civil War and Reconstruction",
      "chronology": {
        "startYear": 1861,
        "endYear": 1877,
        "display": "1861–1877 CE",
        "approximate": false
      },
      "significance": "How could an order with so many exceptions help destroy slavery?",
      "learningOutcome": "Secessionists fought to protect slavery. Enslaved people and Black soldiers helped turn Union victory into emancipation, and the fight over citizenship continued long after surrender.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh129.story1",
          "heading": "An order with exceptions",
          "purpose": "On January 1, 1863, President Abraham Lincoln issued an order declaring millions of enslaved people free.",
          "modules": [
            {
              "id": "module.wh129.story1",
              "type": "prose",
              "body": "On January 1, 1863, President Abraham Lincoln issued an order declaring millions of enslaved people free. A person enslaved in Kentucky could have read every word of it and still been held in slavery the next day. Kentucky had stayed on Lincoln’s side in the war.",
              "claimIds": [
                "claim.wh129.story1"
              ],
              "sourceIds": [
                "source.wh129.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh129.story2",
          "heading": "Why the Union broke",
          "purpose": "Two years earlier Mississippi’s leaders had explained in writing why they were leaving the United States, then often called the Union.",
          "modules": [
            {
              "id": "module.wh129.story2",
              "type": "prose",
              "body": "Two years earlier Mississippi’s leaders had explained in writing why they were leaving the United States, then often called the Union. They put slavery at the center of their case. Enslaved people produced crops that brought enormous wealth to their owners. Mississippi joined other southern states in a new Confederacy that fought to break away.",
              "claimIds": [
                "claim.wh129.story2"
              ],
              "sourceIds": [
                "source.wh129.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh129.story3",
          "heading": "Freedom across the lines",
          "purpose": "Lincoln issued his Emancipation Proclamation using his powers as commander in wartime.",
          "modules": [
            {
              "id": "module.wh129.story3",
              "type": "prose",
              "body": "Lincoln issued his Emancipation Proclamation using his powers as commander in wartime. It applied to places still in rebellion. Those were precisely the places where the Union could have the most trouble enforcing it. Enslaved people made their own way to Union lines. Black men enlisted by the thousands to fight the armies keeping others in bondage.",
              "claimIds": [
                "claim.wh129.story3"
              ],
              "sourceIds": [
                "source.wh129.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh129.story4",
          "heading": "Changing the Constitution",
          "purpose": "The Union won the war in 1865.",
          "modules": [
            {
              "id": "module.wh129.story4",
              "type": "prose",
              "body": "The Union won the war in 1865. Ending slavery throughout the country took a change to the Constitution. During the rebuilding years called [[Reconstruction]], two more changes followed. One secured citizenship and equal protection under the law. Another forbade governments to deny men the vote because of their race or previous enslavement.",
              "claimIds": [
                "claim.wh129.story4"
              ],
              "sourceIds": [
                "source.wh129.ref3",
                "source.wh129.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh129.story5",
          "heading": "A fight over enforcement",
          "purpose": "Black men cast ballots and won public office.",
          "modules": [
            {
              "id": "module.wh129.story5",
              "type": "prose",
              "body": "Black men cast ballots and won public office. White southern lawmakers tried to control freed people’s work and movement through laws called Black Codes. White groups used threats and violence to drive Black voters away. A voter might have a right written into the Constitution and still need someone willing to protect him on the road to the polls.",
              "claimIds": [
                "claim.wh129.story5"
              ],
              "sourceIds": [
                "source.wh129.ref3",
                "source.wh129.ref4",
                "source.wh129.ref5",
                "source.wh129.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh129.think",
          "heading": "Your turn",
          "purpose": "Officials could protect voters on the way in and stop the threats.",
          "modules": [
            {
              "id": "module.wh129.think1",
              "type": "prompt",
              "promptId": "prompt.wh129.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh129.think2",
              "type": "prompt",
              "promptId": "prompt.wh129.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh129.word1",
          "label": "Reconstruction",
          "kind": "word",
          "primarySectionId": "section.wh129.story4",
          "definition": "The period after the US Civil War when people fought over reuniting the country and enforcing new rights.",
          "gloss": "rebuilding after the Civil War",
          "featured": true,
          "claimIds": [
            "claim.wh129.story4"
          ],
          "sourceIds": [
            "source.wh129.ref3",
            "source.wh129.ref4"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh129.story1",
        "section.wh129.story2",
        "section.wh129.story3",
        "section.wh129.story4",
        "section.wh129.story5",
        "section.wh129.think"
      ],
      "claimIds": [
        "claim.wh129.story1",
        "claim.wh129.story2",
        "claim.wh129.story3",
        "claim.wh129.story4",
        "claim.wh129.story5"
      ],
      "sourceIds": [
        "source.wh129.ref1",
        "source.wh129.ref2",
        "source.wh129.ref3",
        "source.wh129.ref4",
        "source.wh129.ref5"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh129.read",
        "prompt.wh129.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh129.story1",
      "statement": "On January 1, 1863, President Abraham Lincoln issued an order declaring millions of enslaved people free.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh129.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh129.story2",
      "statement": "Two years earlier Mississippi’s leaders had explained in writing why they were leaving the United States, then often called the Union.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh129.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh129.story3",
      "statement": "Lincoln issued his Emancipation Proclamation using his powers as commander in wartime.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh129.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh129.story4",
      "statement": "The Union won the war in 1865.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh129.ref3",
        "source.wh129.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh129.story5",
      "statement": "Black men cast ballots and won public office.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh129.ref3",
        "source.wh129.ref4",
        "source.wh129.ref5",
        "source.wh129.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh129.ref1",
      "title": "Avalon Project - Confederate States of America - Mississippi Secession",
      "publisher": "Yale Law School, Avalon Project",
      "url": "https://avalon.law.yale.edu/19th_century/csa_missec.asp?MobileOptOut=1",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Mississippi declaration, opening explanation. Secessionist leadership's stated commitment to slavery. Racist advocacy, no general electorate survey.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh129.ref2",
      "title": "The Emancipation Proclamation | National Archives",
      "publisher": "US National Archives",
      "url": "https://www.archives.gov/exhibits/featured-documents/emancipation-proclamation",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Proclamation, geographic limits and military service. Reach of the order and enlistment. No household chronology.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh129.ref3",
      "title": "Reconstruction and Repression, 1865-1900 - Civil Rights (U.S. National Park Service)",
      "publisher": "US National Park Service",
      "url": "https://www.nps.gov/subjects/civilrights/reconstructionandrepression.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Black Codes and postwar amendments. Southern restriction and Reconstruction. Constitutional text controls details.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh129.ref4",
      "title": "15th Amendment to the U.S. Constitution: Voting Rights (1870) | National Archives",
      "publisher": "US National Archives",
      "url": "https://www.archives.gov/milestone-documents/15th-amendment",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Fifteenth Amendment, ratification and voting after 1870. Political participation and later barriers. Avoid backdating later laws.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh129.ref5",
      "title": "The Ku Klux Klan Act of 1871",
      "publisher": "US House of Representatives",
      "url": "https://history.house.gov/Historical-Highlights/1851-1900/hh_1871_04_20_KKK_Act/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Threats and October 1871 South Carolina enforcement. State response, not household testimony.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh129.read",
      "lessonId": "lesson.united-states.civil-war-and-emancipation",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did slavery survive in Kentucky after Lincoln’s 1863 order?",
      "hint": "Look again at “Freedom across the lines”. What did the places covered by the order have in common? Compare Kentucky in the opening.",
      "explanation": "Kentucky stayed in the Union, outside the area named in the order.",
      "options": [
        {
          "label": "The order applied only to men joining the army.",
          "feedback": "Look again at “Freedom across the lines”. What did the places covered by the order have in common? Compare Kentucky in the opening.",
          "id": "option.wh129.choice2"
        },
        {
          "label": "Kentucky had left the Union before the order took effect.",
          "feedback": "Look again at “Freedom across the lines”. What did the places covered by the order have in common? Compare Kentucky in the opening.",
          "id": "option.wh129.choice3"
        },
        {
          "label": "The order applied to places still fighting the Union.",
          "feedback": "Kentucky stayed in the Union, outside the area named in the order.",
          "id": "option.wh129.choice1"
        }
      ],
      "bestOptionId": "option.wh129.choice1"
    },
    {
      "id": "prompt.wh129.apply",
      "lessonId": "lesson.united-states.civil-war-and-emancipation",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a town lets Black men register to vote but a crowd threatens them at the door on election day. What would actually help those voters use their rights?",
      "hint": "Look again at “A fight over enforcement”. Think about what stands between them and the ballot box.",
      "explanation": "Officials could protect voters on the way in and stop the threats."
    }
  ]
};
