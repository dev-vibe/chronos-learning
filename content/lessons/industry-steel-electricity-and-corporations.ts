import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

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
          "purpose": "Make the size of the station’s machinery tangible.",
          "modules": [
            {
              "id": "module.wh136.story1",
              "type": "prose",
              "body": "Imagine guiding a machine past an iron column with barely a finger’s width to spare. Even if you squeeze it through, can you put it down?\n\nBefore Thomas Edison’s crew could open an electric station in New York City in 1882, they had to solve a weight problem at 257 Pearl Street. Each machine that made electricity would weigh about 30 tons once joined to its steam engine. The plan called for six such pairs on the second floor. The old floor couldn’t take the weight.",
              "claimIds": [
                "claim.wh136.story1"
              ],
              "sourceIds": [
                "source.wh136.ref1",
                "source.wh136.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh136.story2",
          "heading": "Building on Pearl Street",
          "purpose": "Connect the building work to the advantages of sharing a station.",
          "modules": [
            {
              "id": "module.wh136.story2",
              "type": "prose",
              "body": "Workers tore out the floor. They built a new one on heavy beams and columns. The iron frame could carry the machinery without putting its weight on the old walls.\n\nWhy go to all that trouble? Think of a shopkeeper in lower Manhattan who wanted a few bright lamps. Where would the steam engine go? At Pearl Street, each pair of machines was designed to power 1,200 lamps. A whole neighborhood of customers could share the machines.",
              "claimIds": [
                "claim.wh136.story2"
              ],
              "sourceIds": [
                "source.wh136.ref1",
                "source.wh136.ref3",
                "source.wh136.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh136.story3",
          "heading": "Keeping the lamps steady",
          "purpose": "Show how station workers responded to changes in demand.",
          "modules": [
            {
              "id": "module.wh136.story3",
              "type": "prose",
              "body": "Steam from basement boilers drove the engines. One engine from the station survives today, built of steel and cast iron. The engines spun huge [[generators]] nicknamed Jumbos. These machines produced electric current.\n\nEvery time a shopkeeper switched on a lamp, the station had a little more work to do. How could the crew tell if the lamps were getting enough electrical push, or voltage?\n\nThey had two lamps of their own to watch. Blue meant the voltage had fallen too low. Red meant it had climbed too high. An operator could adjust the controls by hand.",
              "claimIds": [
                "claim.wh136.story3"
              ],
              "sourceIds": [
                "source.wh136.ref1",
                "source.wh136.ref5",
                "source.wh136.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh136.story4",
          "heading": "A factory for wires",
          "purpose": "Trace how specialized factories and street crews linked the station to customers.",
          "modules": [
            {
              "id": "module.wh136.story4",
              "type": "prose",
              "body": "Between the station and the shop lay streets that sometimes froze so hard the digging crews had to stop.\n\nEdison owned a share of four businesses that together employed over a thousand people. One built generators. Another made lamps. A third, the Electric Tube Company, made the parts to bury in those streets.\n\nWorkers fitted two copper rods inside each iron pipe. Current could travel out along one rod and back along the other.\n\nCrews laid the pipes in trenches and joined them end to end. Then each building needed its own connection.",
              "claimIds": [
                "claim.wh136.story4"
              ],
              "sourceIds": [
                "source.wh136.ref1",
                "source.wh136.ref2",
                "source.wh136.ref4",
                "source.wh136.ref6"
              ]
            },
            {
              "id": "module.wh136.evidence",
              "type": "knowledge",
              "eyebrow": "Can iron do both jobs?",
              "title": "Can iron do both jobs?",
              "body": "Imagine a builder who trusts iron. He wants to rest the machines on iron columns and pack bare copper rods tightly together inside iron pipes. Approve one idea and reject the other. What could go wrong?",
              "items": [
                {
                  "label": "Beneath the engines",
                  "detail": "The station’s iron columns stood on broad plates. Under the plates lay three feet of solid concrete."
                },
                {
                  "label": "Inside a factory tube",
                  "detail": "The Electric Tube Company made insulated pipes for Pearl Street. In one surviving example of this design, cardboard spacers hold the copper rods apart. A thick, tar-like mixture fills the gaps."
                },
                {
                  "label": "A clue from the patent",
                  "detail": "Edison’s design calls for a filling that blocks electric current. Both copper and iron let current pass."
                }
              ],
              "sourceIds": [
                "source.wh136.ref1",
                "source.wh136.ref2",
                "source.wh136.ref4",
                "source.wh136.ref6"
              ],
              "claimIds": [
                "claim.wh136.clue1",
                "claim.wh136.clue2",
                "claim.wh136.clue3",
                "claim.wh136.finding"
              ]
            },
            {
              "id": "module.wh136.finding",
              "type": "prose",
              "body": "Keep the columns. They carry the load down to the concrete. Reject the bare rods touching each other. Current could take a shortcut straight from the outgoing rod to the return rod, bypassing the lamps. The spacers and filling act as insulation, keeping the rods apart from each other and from the iron pipe.",
              "sourceIds": [
                "source.wh136.ref1",
                "source.wh136.ref2",
                "source.wh136.ref4",
                "source.wh136.ref6"
              ],
              "claimIds": [
                "claim.wh136.clue1",
                "claim.wh136.clue2",
                "claim.wh136.clue3",
                "claim.wh136.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh136.story5",
          "heading": "At the shop counter",
          "purpose": "Use the company’s trial offer to weigh the benefits and risks of shared power.",
          "modules": [
            {
              "id": "module.wh136.story5",
              "type": "prose",
              "body": "In the summer of 1882, the company running the station offered local tenants and owners a deal. Try the lights. Keep the service and pay for the wiring and connection. Turn it down and owe nothing for either.\n\nPearl Street began regular service on September 4. Imagine trying the lights in your shop. Your own wires connect the lamps to the shared line under the street.\n\nSuddenly every shop along the row goes dark. A break in a shared line could explain that. Replacing your own lamp wouldn’t fix it.\n\nBefore you agreed to pay, you might want to know how quickly a crew could find the break.",
              "claimIds": [
                "claim.wh136.story5"
              ],
              "sourceIds": [
                "source.wh136.ref1",
                "source.wh136.ref5"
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
            "source.wh136.ref1",
            "source.wh136.ref5",
            "source.wh136.ref7"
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
        "claim.wh136.story5",
        "claim.wh136.clue1",
        "claim.wh136.clue2",
        "claim.wh136.clue3",
        "claim.wh136.finding"
      ],
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref5",
        "source.wh136.ref3",
        "source.wh136.ref7",
        "source.wh136.ref2",
        "source.wh136.ref4",
        "source.wh136.ref6"
      ],
      "mediaIds": [
        "media.wh136.hero"
      ],
      "promptIds": [
        "prompt.wh136.read",
        "prompt.wh136.apply"
      ],
      "heroMediaId": "media.wh136.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined installation at Pearl Street, New York, in 1882. The new floor had to carry six generators and their engines."
    }
  ],
  "claims": [
    {
      "id": "claim.wh136.story1",
      "statement": "The original second floor of 257 Pearl Street could not support the planned engines and dynamos.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh136.story2",
      "statement": "An independent iron frame supported six engine and dynamo pairs at Pearl Street.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref3",
        "source.wh136.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh136.story3",
      "statement": "Pearl Street used red and blue indicator lamps to alert operators to high and low voltage.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref5",
        "source.wh136.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh136.story4",
      "statement": "The Electric Tube Company supplied insulated underground conductors for the Pearl Street district.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref2",
        "source.wh136.ref4",
        "source.wh136.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh136.story5",
      "statement": "In 1882 the company offered district customers a trial with wiring and connection charges waived if they declined permanent service.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh136.clue1",
      "statement": "Beneath the engines — The station’s iron columns stood on broad plates. Under the plates lay three feet of solid concrete.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref2",
        "source.wh136.ref4",
        "source.wh136.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh136.clue2",
      "statement": "Inside a factory tube — The Electric Tube Company made insulated pipes for Pearl Street. In one surviving example of this design, cardboard spacers hold the copper rods apart. A thick, tar-like mixture fills the gaps.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref2",
        "source.wh136.ref4",
        "source.wh136.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh136.clue3",
      "statement": "A clue from the patent — Edison’s design calls for a filling that blocks electric current. Both copper and iron let current pass.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref2",
        "source.wh136.ref4",
        "source.wh136.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh136.finding",
      "statement": "Keep the columns. They carry the load down to the concrete. Reject the bare rods touching each other. Current could take a shortcut straight from the outgoing rod to the return rod, bypassing the lamps. The spacers and filling act as insulation, keeping the rods apart from each other and from the iron pipe.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref2",
        "source.wh136.ref4",
        "source.wh136.ref6"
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
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Thomas A. Edison Papers, Rutgers University, pp. 423–426, John Lieb’s recollection and Dynamo Room illustration and text. Documents the independent iron frame, concrete footings, six assemblies, approximate weights and lamp ratings, crane, colored indicators, manual controls and test lamps. Page 426 and notes 9 and 11 cover digging delays, customer connections, the summer trial offer and September 4 opening.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh136.ref2",
      "title": "EDISON’S MANUFACTURING OPERATIONS",
      "publisher": "Thomas A. Edison Papers, Rutgers University",
      "url": "https://edison.rutgers.edu/images/archive/innovations/EL/ManufacturingShopsHeadnote.pdf#page=6",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Thomas A. Edison Papers, Rutgers University, opening paragraphs on four firms and combined employment. Electric Tube Company, pp. 664–665, documents manufacture of insulated conductors and installation in trenches serving the New York district.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh136.ref3",
      "title": "Edison's Electric Lighting System - Thomas Edison National Historical Park (U.S. National Park Service)",
      "publisher": "US National Park Service",
      "url": "https://www.nps.gov/edis/year-of-innovation-jan.htm",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Thomas Edison National Historical Park, US National Park Service, opening paragraph on the system of electric lighting and the role of Pearl Street and Edison’s companies in early utility service.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh136.ref4",
      "title": "Two-Core Edison Tube",
      "publisher": "Two-Core Edison Tube",
      "url": "https://collection.sciencemuseumgroup.org.uk/objects/co8615769",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Science Museum Group, description of the 1882 tube later used in Brisbane. The entry identifies the same type at Pearl Street and describes copper rods, cardboard spacers, bituminous insulation, iron casing and junction boxes."
    },
    {
      "id": "source.wh136.ref5",
      "title": "Edison Jumbo Enginedriver Dynamo",
      "publisher": "Edison Jumbo Enginedriver Dynamo",
      "url": "https://www.asme.org/about-asme/engineering-history/landmarks/48-edison-jumbo-engine-driver-dynamo",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. American Society of Mechanical Engineers, landmark 48, 1882 entry. Explains the elephant nickname, direct coupling to a steam engine without belts, six generators and commercial opening."
    },
    {
      "id": "source.wh136.ref6",
      "title": "Underground Conductor, US Patent 251,552",
      "publisher": "Underground Conductor, US Patent 251,552",
      "url": "https://edison.rutgers.edu/images/archive/patents/00251552.PDF#page=2",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Thomas A. Edison, December 27, 1881, specification and description of figures 1–2. Explains outgoing and return conductors, pasteboard spacers and asphalt insulation preventing electrical contact between rods or with the outer metal pipe."
    },
    {
      "id": "source.wh136.ref7",
      "title": "Armington & Sims Steam Engine Used with Edison Jumbo Dynamo, 1882",
      "publisher": "Armington & Sims Steam Engine Used with Edison Jumbo Dynamo, 1882",
      "url": "https://www.thehenryford.org/collections/explore/artifact/425754",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The Henry Ford, object 30.1505.1, Artifact Details, Material. Lists steel and cast iron for this preserved engine only."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh136.read",
      "lessonId": "lesson.industry.steel-electricity-and-corporations",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Edison’s team need a big building on Pearl Street?",
      "hint": "Look again at “Building on Pearl Street”.",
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
  ],
  "cards": [
    {
      "id": "card.wh136.story",
      "title": "The Pearl Street Jumbo",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1870,
        "endYear": 1914,
        "display": "c. 1870–1914 CE",
        "approximate": true
      },
      "place": "Lower Manhattan, New York City",
      "significance": "Testing a single Jumbo meant finding a way to imitate a whole neighborhood’s demand for power.",
      "revealTitle": "The Pearl Street Jumbo",
      "revealBody": "Up on the top floor at Pearl Street, workers kept 1,000 lamps for testing. They could connect a generator to these lamps and see how it worked while it was disconnected from the neighborhood.",
      "depictionLabel": "Reconstruction · The Pearl Street Jumbo",
      "facts": [
        "The Jumbo generator took its nickname from a famous circus elephant.",
        "A steam engine drove it directly, without a belt.",
        "Each engine and generator together weighed about 30 tons.",
        "The station’s top floor held 1,000 test lamps."
      ],
      "lessonIds": [
        "lesson.industry.steel-electricity-and-corporations"
      ],
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref5",
        "source.wh136.ref3",
        "source.wh136.ref7",
        "source.wh136.ref2",
        "source.wh136.ref4",
        "source.wh136.ref6"
      ],
      "mediaId": "media.wh136.hero",
      "unlockLessonId": "lesson.industry.steel-electricity-and-corporations",
      "recallPrompt": "How could a crew test a repaired Jumbo without asking hundreds of customers to turn on their lamps?"
    }
  ],
  "media": [
    {
      "id": "media.wh136.hero",
      "locator": mediaLocator('media.wh136.hero'),
      "alt": "Two workers pull a rope as a third guides a chain-slung generator past an iron column in a sunlit machine room.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Pearl Street Jumbo",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh136.ref1",
        "source.wh136.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/industry-steel-electricity-and-corporations.md#image-lifecycle"
    }
  ]
};
