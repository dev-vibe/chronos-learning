import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh56Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.mesoamerica.classic-maya",
      "status": "draft",
      "legacyAliases": [],
      "title": "Classic Maya Cities and Knowledge",
      "masthead": "c. 250–800 CE",
      "place": "Tikal and Caracol in the Maya lowlands",
      "chronology": {
        "startYear": 250,
        "endYear": 800,
        "display": "c. 250–800 CE",
        "approximate": true
      },
      "significance": "When kings stop carving dates, what happens to the people who live around them?",
      "learningOutcome": "Maya courts used calendars and writing to claim power over rivals. A gap in kings’ monuments leaves a mystery about life in the rest of the city.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh56.story1",
          "heading": "A break in the dates",
          "purpose": "Spot a gap in the record of Maya kings.",
          "modules": [
            {
              "id": "module.wh56.story1",
              "type": "prose",
              "body": "At Tikal in northern Guatemala, a row of tall stone slabs faces the plaza. Look closely at one and you can pick out a Maya king among the carvings. A slab like this is called a stela.\n\nPut Tikal’s surviving dated royal monuments in order and the dates suddenly jump more than a century. They pick up again in 692 CE. What happened to the people who lived around that plaza in the missing years?",
              "claimIds": [
                "claim.wh56.story1"
              ],
              "sourceIds": [
                "source.wh56.ref1",
                "source.wh56.ref4",
                "source.wh56.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh56.story2",
          "heading": "Recording a king’s deeds",
          "purpose": "Learn how a shared calendar lets readers compare inscriptions.",
          "modules": [
            {
              "id": "module.wh56.story2",
              "type": "prose",
              "body": "Maya [[scribes]] could record a king’s name, the day he took the throne and whom he fought. At Caracol, east of Tikal in present-day Belize, two different stones tell of the same king taking power in 553 CE.\n\nOne Maya calendar, the Long Count, counted days from a starting point in 3114 BCE. We write its five numbers from the largest unit of time to the smallest, a single day. That lets us line up events across cities.",
              "claimIds": [
                "claim.wh56.story2"
              ],
              "sourceIds": [
                "source.wh56.ref1",
                "source.wh56.ref4",
                "source.wh56.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh56.story3",
          "heading": "A rival claims victory",
          "purpose": "Read the defeat from a rival court’s point of view.",
          "modules": [
            {
              "id": "module.wh56.story3",
              "type": "prose",
              "body": "One of those stones turned up in pieces in the middle of a ballcourt. On it, Caracol’s King K’an II celebrated a victory over Tikal during his father’s reign. The battle took place in 562 CE, near the start of Tikal’s gap. By recalling that victory, K’an II could remind people how powerful his family had been.\n\nWho led the attack? A crack cuts through the answer on the stone, now called Altar 21. Some scholars think a king of the Snake dynasty led it. His successors later ruled from Calakmul.",
              "claimIds": [
                "claim.wh56.story3"
              ],
              "sourceIds": [
                "source.wh56.ref5",
                "source.wh56.ref6",
                "source.wh56.ref7",
                "source.wh56.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh56.story4",
          "heading": "Water for the city",
          "purpose": "Consider what evidence would tell us about families during the gap.",
          "modules": [
            {
              "id": "module.wh56.story4",
              "type": "prose",
              "body": "Follow a raindrop across a plaza at Tikal. Builders tilted the pavement so water flowed into reservoirs that helped the city through the dry season. Families grew food in gardens near their homes.\n\nDid people keep tending those gardens after the battle? The evidence for gardening covers several centuries. To see what changed around 562, archaeologists need more precise dates for the traces families left behind.",
              "claimIds": [
                "claim.wh56.story4"
              ],
              "sourceIds": [
                "source.wh56.ref2",
                "source.wh56.ref3"
              ]
            },
            {
              "id": "module.wh56.evidence",
              "type": "knowledge",
              "eyebrow": "One stone, two dates",
              "title": "One stone, two dates",
              "body": "Put these Long Counts in order. Compare numbers from the left. At the first difference, the smaller number comes first. Which Caracol event falls near the start of Tikal’s gap? What could ashes from a cooking fire dated to that gap tell you?",
              "items": [
                {
                  "label": "Caracol · dedication",
                  "detail": "9.10.0.0.0 — K’an II dedicates Altar 21."
                },
                {
                  "label": "Tikal · Stela 17",
                  "detail": "9.6.3.9.15 — A date survives on the left side of the stone."
                },
                {
                  "label": "Tikal · Altar 14",
                  "detail": "9.13.0.0.0 — Dated royal monuments return."
                },
                {
                  "label": "Caracol · battle",
                  "detail": "9.6.8.4.2 — Altar 21 recalls the defeat of Tikal."
                }
              ],
              "sourceIds": [
                "source.wh56.ref1",
                "source.wh56.ref2",
                "source.wh56.ref4",
                "source.wh56.ref5",
                "source.wh56.ref6",
                "source.wh56.ref9"
              ],
              "claimIds": [
                "claim.wh56.clue1",
                "claim.wh56.clue2",
                "claim.wh56.clue3",
                "claim.wh56.clue4",
                "claim.wh56.finding"
              ]
            },
            {
              "id": "module.wh56.finding",
              "type": "prose",
              "body": "The two dates starting with 9.6 come first. Stela 17 gives 557 CE and the battle follows in 562. Then come the altar dedications in 633 and 692. The ashes would place people at one hearth. To see whether the city emptied out, compare signs of cooking in many homes before and after 562.",
              "sourceIds": [
                "source.wh56.ref1",
                "source.wh56.ref2",
                "source.wh56.ref4",
                "source.wh56.ref5",
                "source.wh56.ref6",
                "source.wh56.ref9"
              ],
              "claimIds": [
                "claim.wh56.clue1",
                "claim.wh56.clue2",
                "claim.wh56.clue3",
                "claim.wh56.clue4",
                "claim.wh56.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh56.story5",
          "heading": "Tikal fights again",
          "purpose": "Test the idea that a gap in royal monuments means an empty city.",
          "modules": [
            {
              "id": "module.wh56.story5",
              "type": "prose",
              "body": "At another Maya city, Dos Pilas, the story of Tikal turns up underfoot. A carved stairway records an attack by Tikal’s king in 672 CE. That’s twenty years before the dated stones return at Tikal.\n\nHow long foreign rulers held power there is still uncertain. Rivals within Tikal may even have broken earlier kings’ monuments. The gap in Tikal’s record could hide a war. Imagine how much of a family’s life could slip through it.",
              "claimIds": [
                "claim.wh56.story5"
              ],
              "sourceIds": [
                "source.wh56.ref1",
                "source.wh56.ref2",
                "source.wh56.ref9",
                "source.wh56.ref10"
              ]
            }
          ]
        },
        {
          "id": "section.wh56.think",
          "heading": "Your turn",
          "purpose": "A rival might celebrate beating that king even if the king left no monument about it.",
          "modules": [
            {
              "id": "module.wh56.think1",
              "type": "prompt",
              "promptId": "prompt.wh56.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh56.think2",
              "type": "prompt",
              "promptId": "prompt.wh56.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh56.word1",
          "label": "scribes",
          "kind": "word",
          "primarySectionId": "section.wh56.story2",
          "definition": "Writers who could record events, names and dates.",
          "gloss": "people trained to write",
          "featured": true,
          "claimIds": [
            "claim.wh56.story2"
          ],
          "sourceIds": [
            "source.wh56.ref1",
            "source.wh56.ref4",
            "source.wh56.ref6"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh56.story1",
        "section.wh56.story2",
        "section.wh56.story3",
        "section.wh56.story4",
        "section.wh56.story5",
        "section.wh56.think"
      ],
      "claimIds": [
        "claim.wh56.story1",
        "claim.wh56.story2",
        "claim.wh56.story3",
        "claim.wh56.story4",
        "claim.wh56.story5",
        "claim.wh56.clue1",
        "claim.wh56.clue2",
        "claim.wh56.clue3",
        "claim.wh56.clue4",
        "claim.wh56.finding"
      ],
      "sourceIds": [
        "source.wh56.ref1",
        "source.wh56.ref4",
        "source.wh56.ref5",
        "source.wh56.ref6",
        "source.wh56.ref7",
        "source.wh56.ref8",
        "source.wh56.ref2",
        "source.wh56.ref3",
        "source.wh56.ref9",
        "source.wh56.ref10"
      ],
      "mediaIds": [
        "media.wh56.hero"
      ],
      "promptIds": [
        "prompt.wh56.read",
        "prompt.wh56.apply"
      ],
      "heroMediaId": "media.wh56.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "Royal portraits and dates survive on stone at Tikal. The sculptor and the scene around the monument are imagined."
    }
  ],
  "claims": [
    {
      "id": "claim.wh56.story1",
      "statement": "Tikal’s surviving dated royal monuments show a gap of over a century before the dedication of Altar 14 and its companion stela in 692 CE.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref1",
        "source.wh56.ref4",
        "source.wh56.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.story2",
      "statement": "Caracol Stela 6 and Altar 21 both record the rise of Yajaw Te’ K’inich II to the throne in 553 CE.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref1",
        "source.wh56.ref4",
        "source.wh56.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.story3",
      "statement": "K’an II dedicated Caracol Altar 21 in 633 CE, recalling Tikal’s defeat in 562 CE during his father’s reign.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref5",
        "source.wh56.ref6",
        "source.wh56.ref7",
        "source.wh56.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.story4",
      "statement": "At Tikal, builders sloped plaza surfaces to channel seasonal rain into reservoirs.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref2",
        "source.wh56.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.story5",
      "statement": "Inscriptions at Dos Pilas record an attack by Tikal’s ruler in 672 CE, within the gap in Tikal’s own series.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref1",
        "source.wh56.ref2",
        "source.wh56.ref9",
        "source.wh56.ref10"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.clue1",
      "statement": "Caracol · dedication — 9.10.0.0.0 — K’an II dedicates Altar 21.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref1",
        "source.wh56.ref2",
        "source.wh56.ref4",
        "source.wh56.ref5",
        "source.wh56.ref6",
        "source.wh56.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.clue2",
      "statement": "Tikal · Stela 17 — 9.6.3.9.15 — A date survives on the left side of the stone.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref1",
        "source.wh56.ref2",
        "source.wh56.ref4",
        "source.wh56.ref5",
        "source.wh56.ref6",
        "source.wh56.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.clue3",
      "statement": "Tikal · Altar 14 — 9.13.0.0.0 — Dated royal monuments return.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref1",
        "source.wh56.ref2",
        "source.wh56.ref4",
        "source.wh56.ref5",
        "source.wh56.ref6",
        "source.wh56.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.clue4",
      "statement": "Caracol · battle — 9.6.8.4.2 — Altar 21 recalls the defeat of Tikal.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref1",
        "source.wh56.ref2",
        "source.wh56.ref4",
        "source.wh56.ref5",
        "source.wh56.ref6",
        "source.wh56.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.finding",
      "statement": "The two dates starting with 9.6 come first. Stela 17 gives 557 CE and the battle follows in 562. Then come the altar dedications in 633 and 692. The ashes would place people at one hearth. To see whether the city emptied out, compare signs of cooking in many homes before and after 562.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref1",
        "source.wh56.ref2",
        "source.wh56.ref4",
        "source.wh56.ref5",
        "source.wh56.ref6",
        "source.wh56.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh56.ref1",
      "title": "Secrets of the Maya: Deciphering Tikal",
      "publisher": "Smithsonian Magazine",
      "url": "https://www.smithsonianmag.com/history/secrets-of-the-maya-deciphering-tikal-2289808/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Roberts, North Acropolis stelae and Long Count paragraphs. Tikal’s portraits, units of the calendar and hiatus to 692. The Dos Pilas passage reports the 672 attack. The political interpretation needs qualification.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh56.ref2",
      "title": "THE HIATUS AT TIKAL, GUATEMALA",
      "publisher": "Ancient Mesoamerica, Cambridge University Press",
      "url": "https://www.cambridge.org/core/journals/ancient-mesoamerica/article/abs/hiatus-at-tikal-guatemala/668B07D43FCF0F743251B350054EDC44",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Moholy-Nagy, 2003, abstract. Compares domestic objects and settlement patterns with inscriptions, notes repeated destruction of monuments and considers political conflict within Tikal.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh56.ref3",
      "title": "Forests, fields, and the edge of sustainability at the ancient Maya city of Tikal",
      "publisher": "PNAS",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4284545/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Lentz et al., PNAS 111, p. 18513, abstract and opening, for household gardens during 600–850 CE. Page 18517, Temple Reservoir and Perdido discussion, for the dry season and plaza slopes that caught rainwater. Checked the full article at https://www.latinamericanstudies.org/tikal/tikal-sustainability.pdf.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh56.ref4",
      "title": "The Monuments and Inscriptions of Tikal: The Carved Monuments",
      "publisher": "The Monuments and Inscriptions of Tikal: The Carved Monuments",
      "url": "https://latinamericanstudies.org/tikal/altar-pairs.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Jones and Satterthwaite, Tikal Report 33A, Stela 17, A1–A4 and discussion of Date B, pp. 39–42. The date 9.6.3.9.15 is secure, its dedication date uncertain. Altar 14, chronology and commentary, pp. 62–63, identifies 9.13.0.0.0 for the pair."
    },
    {
      "id": "source.wh56.ref5",
      "title": "Investigations at the Classic Maya City of Caracol, Belize: 1985–1987",
      "publisher": "Investigations at the Classic Maya City of Caracol, Belize: 1985–1987",
      "url": "https://caracol.org/wp-content/uploads/2016/05/Monograph3.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Chase and Chase, p. 33, fig. 27 and accompanying account. Altar 21 lay in the middle of the A Group ballcourt, measures 126 cm across and has 128 glyph blocks. Gives 9.6.8.4.2 and 9.10.0.0.0. The discussion of Tikal Altar 14 in Caracol and the Maya Lowlands gives 9.13.0.0.0 as 692 CE."
    },
    {
      "id": "source.wh56.ref6",
      "title": "Caracol Altar 21 Revisited: More Data on Double Bird and Tikal’s Wars of the Mid-Sixth Century",
      "publisher": "Caracol Altar 21 Revisited: More Data on Double Bird and Tikal’s Wars of the Mid-Sixth Century",
      "url": "https://www.mesoweb.com/pari/publications/journal/601/Altar21.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Simon Martin, pp. 1–4, figs. 1–3 and 5. K’an II’s dedication in 633, the parallel accession passages for his father in 553 and the contrast between the Tikal title in Q3 and damage at Q4–R4 in the 562 passage."
    },
    {
      "id": "source.wh56.ref7",
      "title": "Chochkitam: A New Classic Maya Dynasty and the Rise of the Kaanu’l (Snake) Kingdom",
      "publisher": "Chochkitam: A New Classic Maya Dynasty and the Rise of the Kaanu’l (Snake) Kingdom",
      "url": "https://www.cambridge.org/core/journals/latin-american-antiquity/article/chochkitam-a-new-classic-maya-dynasty-and-the-rise-of-the-kaanul-snake-kingdom/4B159579FC231D829B3F42785E19155C",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Discussion following fig. 1, paragraphs on Dzibanche and the new reading of Altar 21. Places the move to Calakmul in 636–640 and attributes the 562 victory to forces from Dzibanche and Caracol."
    },
    {
      "id": "source.wh56.ref8",
      "title": "Transformation, Growth, and Governance at Caracol, Belize",
      "publisher": "Transformation, Growth, and Governance at Caracol, Belize",
      "url": "https://caracol.org/wp-content/uploads/2023/11/CH-2_A-Chase.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Adrian S. Z. Chase, p. 22, discussion of K’an II’s link to his father through Altar 21 and objection to identifying a Snake ruler from the damaged Q4 block."
    },
    {
      "id": "source.wh56.ref9",
      "title": "Set in Stone: Hiatuses and Dynastic Politics at Tikal, Guatemala",
      "publisher": "Set in Stone: Hiatuses and Dynastic Politics at Tikal, Guatemala",
      "url": "https://www.cambridge.org/core/journals/ancient-mesoamerica/article/abs/set-in-stone-hiatuses-and-dynastic-politics-at-tikal-guatemala/5AEB23FA1D18F3297E6AC6909B4D90CD",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Moholy-Nagy, 2016, abstract. Royal use of history to assert power, archaeological challenge to citywide decline and the possibility of damage by competing factions."
    },
    {
      "id": "source.wh56.ref10",
      "title": "Rescuing the Origins of Dos Pilas Dynasty: A Salvage of Hieroglyphic Stairway #2, Structure L5-49",
      "publisher": "Rescuing the Origins of Dos Pilas Dynasty: A Salvage of Hieroglyphic Stairway #2, Structure L5-49",
      "url": "https://www.famsi.org/reports/01098/01098FahsenInterim.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Federico Fahsen, interim report, Stairway 2 West, Step 6, fig. 13 and comparison with Stairway 4, Step 3. The parallel accounts place the Tikal attack in 672. Use the year only, as the prose and chronological table disagree on Long Count digits."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh56.read",
      "lessonId": "lesson.mesoamerica.classic-maya",
      "kind": "supported-selection",
      "required": true,
      "question": "Why does the altar at Caracol matter to the story of Tikal?",
      "hint": "Look again at “A rival claims victory”.",
      "explanation": "Caracol’s victory connects the break in Tikal’s monuments to a struggle between cities.",
      "options": [
        {
          "label": "It records when Tikal’s reservoirs ran dry.",
          "feedback": "Look again at “A rival claims victory”. Compare the date on the altar with the start of the gap.",
          "id": "option.wh56.choice3"
        },
        {
          "label": "It records a defeat just as Tikal’s monuments go quiet.",
          "feedback": "Caracol’s victory connects the break in Tikal’s monuments to a struggle between cities.",
          "id": "option.wh56.choice1"
        },
        {
          "label": "It names the people who cared for Tikal’s gardens.",
          "feedback": "Look again at “A rival claims victory”. Compare the date on the altar with the start of the gap.",
          "id": "option.wh56.choice2"
        }
      ],
      "bestOptionId": "option.wh56.choice1"
    },
    {
      "id": "prompt.wh56.apply",
      "lessonId": "lesson.mesoamerica.classic-maya",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine another Maya king stops putting up monuments. Why might you look for his name in a rival city?",
      "hint": "Look again at “A rival claims victory”. Think about who would want to celebrate a battle.",
      "explanation": "A rival might celebrate beating that king even if the king left no monument about it."
    }
  ],
  "cards": [
    {
      "id": "card.wh56.story",
      "title": "Caracol’s Ballcourt Altar",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 250,
        "endYear": 800,
        "display": "c. 250–800 CE",
        "approximate": true
      },
      "place": "Tikal and Caracol in the Maya lowlands",
      "significance": "A stone in a ballcourt preserved the story of Tikal’s defeat 71 years after the battle.",
      "revealTitle": "Caracol’s Ballcourt Altar",
      "revealBody": "You separated the date of the battle from the date of the stone. That distance in time matters. K’an II was telling a story about his father’s reign, linking his own rule to an old victory.",
      "depictionLabel": "Reconstruction · Caracol’s Ballcourt Altar",
      "facts": [
        "The round stone measured 126 centimeters across.",
        "Carvers fitted 128 blocks of writing onto it.",
        "The altar recalls the day K’an II’s father took the throne in 553 CE.",
        "A crack spared the title of Tikal’s defeated king but damaged the victor’s name."
      ],
      "lessonIds": [
        "lesson.mesoamerica.classic-maya"
      ],
      "sourceIds": [
        "source.wh56.ref1",
        "source.wh56.ref4",
        "source.wh56.ref5",
        "source.wh56.ref6",
        "source.wh56.ref7",
        "source.wh56.ref8",
        "source.wh56.ref2",
        "source.wh56.ref3",
        "source.wh56.ref9",
        "source.wh56.ref10"
      ],
      "mediaId": "media.wh56.hero",
      "unlockLessonId": "lesson.mesoamerica.classic-maya",
      "recallPrompt": "Why would using 633 as the battle date put the defeat in the wrong part of Tikal’s gap?"
    }
  ],
  "media": [
    {
      "id": "media.wh56.hero",
      "locator": mediaLocator('media.wh56.hero'),
      "alt": "A Maya sculptor works on a stone monument in a forest clearing.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Caracol’s Ballcourt Altar",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh56.ref1",
        "source.wh56.ref4",
        "source.wh56.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/mesoamerica-classic-maya.md#image-lifecycle"
    }
  ]
};
