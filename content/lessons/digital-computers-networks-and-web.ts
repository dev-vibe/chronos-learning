import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh159Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.digital.computers-networks-and-web",
      "status": "draft",
      "legacyAliases": [],
      "title": "Computers, Networks, and the World Wide Web",
      "masthead": "c. 1940–1995 CE",
      "place": "California and CERN in Switzerland",
      "chronology": {
        "startYear": 1940,
        "endYear": 1995,
        "display": "c. 1940–1995 CE",
        "approximate": true
      },
      "significance": "How could a computer send a message twenty years before anyone invented the Web?",
      "learningOutcome": "Computers could already do work and exchange data. The Web gave people a common way to link and read information across machines.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh159.story1",
          "heading": "A message of two letters",
          "purpose": "Ask how someone at a keyboard could tell what a distant computer received.",
          "modules": [
            {
              "id": "module.wh159.story1",
              "type": "prose",
              "body": "Charley Kline typed the letter L. Over the telephone came a strange answer. One, one, four.\n\nIt was October 29, 1969. Kline, a student at UCLA in Los Angeles, was trying to log in to a computer hundreds of miles up the California coast. At the Stanford Research Institute, programmer Bill Duvall was checking what arrived.\n\nAccording to UCLA’s account, Duvall read out the numbers he saw. Kline checked what the digits meant in the computer’s code. Duvall was reading numbers in base eight, also called octal. In that system, 114 was the code for L!",
              "claimIds": [
                "claim.wh159.story1"
              ],
              "sourceIds": [
                "source.wh159.ref1",
                "source.wh159.ref4",
                "source.wh159.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh159.story2",
          "heading": "Giving one computer a job",
          "purpose": "Show what giving a machine instructions meant to early programmers.",
          "modules": [
            {
              "id": "module.wh159.story2",
              "type": "prose",
              "body": "A few decades earlier, giving even one computer instructions could take days. In a photograph from around 1946, two programmers trained in mathematics, Frances Bilas and Betty Jean Jennings, stand at the controls of a room-sized electronic computer called ENIAC.\n\nENIAC had separate parts for tasks like multiplying and dividing. Suppose you needed to multiply two numbers, then divide the result by ten. Programmers worked out a route through the machine, plugged in wires and set switches to make it happen.",
              "claimIds": [
                "claim.wh159.story2"
              ],
              "sourceIds": [
                "source.wh159.ref3",
                "source.wh159.ref10"
              ]
            }
          ]
        },
        {
          "id": "section.wh159.story3",
          "heading": "Getting two computers talking",
          "purpose": "Separate the phone call between people from the data exchange between machines.",
          "modules": [
            {
              "id": "module.wh159.story3",
              "type": "prose",
              "body": "Back in 1969, Kline could give instructions by typing. The challenge was getting another computer to act on them. An experimental [[network]] called ARPANET connected the two machines so they could exchange information.\n\nNext Kline typed O. Duvall read back 117, the code for O. Then Kline pressed G and the system crashed.\n\nSo how much of the command LOGIN had made it through? The phone carried the men’s voices. ARPANET carried LO all the way to the other computer. Later that night, they tried again and logged in.",
              "claimIds": [
                "claim.wh159.story3"
              ],
              "sourceIds": [
                "source.wh159.ref1",
                "source.wh159.ref4",
                "source.wh159.ref5"
              ]
            },
            {
              "id": "module.wh159.evidence",
              "type": "knowledge",
              "eyebrow": "Which trail leads to a name?",
              "title": "Which trail leads to a name?",
              "body": "Try two checks. First, did the Stanford Research Institute receive an O? Then, who wrote the original line-mode browser, a program for reading web pages? Decide which check needs a web page and which link you’d follow.",
              "items": [
                {
                  "label": "California, 1969",
                  "detail": "The programmer at the receiving computer reported 114 followed by 117. In his code, L was 114 and O was 117."
                },
                {
                  "label": "CERN’s first website, 1992 version",
                  "detail": "The Web project page offered a Help link for using a browser and a People link for finding project contributors."
                },
                {
                  "label": "Two entries on the contributors’ page",
                  "detail": "Tim Berners-Lee wrote the browser for a computer called the NeXT. Nicola Pellow wrote the original line-mode browser."
                }
              ],
              "sourceIds": [
                "source.wh159.ref4",
                "source.wh159.ref6",
                "source.wh159.ref8",
                "source.wh159.ref9"
              ],
              "claimIds": [
                "claim.wh159.clue1",
                "claim.wh159.clue2",
                "claim.wh159.clue3",
                "claim.wh159.finding"
              ]
            },
            {
              "id": "module.wh159.finding",
              "type": "prose",
              "body": "The phone report settles the first check. The code 117 confirms that O arrived. For the second, follow People to the entry for Nicola Pellow. Help might sound tempting, but it explained how to use a browser. The Web let readers follow a link from the project to its creators.",
              "sourceIds": [
                "source.wh159.ref4",
                "source.wh159.ref6",
                "source.wh159.ref8",
                "source.wh159.ref9"
              ],
              "claimIds": [
                "claim.wh159.clue1",
                "claim.wh159.clue2",
                "claim.wh159.clue3",
                "claim.wh159.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh159.story4",
          "heading": "A problem for scientists",
          "purpose": "Explore why scientists could lose track of information even after they had written it down.",
          "modules": [
            {
              "id": "module.wh159.story4",
              "type": "prose",
              "body": "Jump ahead twenty years to CERN, a research center near Geneva, Switzerland. Imagine you’ve just joined an experiment there. You need to change a piece of equipment. Which other experiments use it? The scientist who knew has gone home to another country. Someone wrote it down, but where?\n\nIn March 1989, Tim Berners-Lee described this problem at CERN. He proposed linking notes together. A note about the equipment could lead you straight to the projects that depended on it.",
              "claimIds": [
                "claim.wh159.story4"
              ],
              "sourceIds": [
                "source.wh159.ref2",
                "source.wh159.ref6",
                "source.wh159.ref7",
                "source.wh159.ref9"
              ]
            }
          ]
        },
        {
          "id": "section.wh159.story5",
          "heading": "A web of links",
          "purpose": "Explain what happens when a reader follows a link and how others could join the Web.",
          "modules": [
            {
              "id": "module.wh159.story5",
              "type": "prose",
              "body": "By the end of 1990, Berners-Lee had built a program called a browser to read pages on the World Wide Web. The first website explained the Web itself.\n\nA link on one page could point to a page on another computer. Follow it and your browser asks that computer for the page. The network carries your request there and the page back. Kline’s two letters had made their trip years before there were any web pages to read.\n\nOn April 30, 1993, CERN made its Web software free for others to use. Now more people could put up pages of their own.",
              "claimIds": [
                "claim.wh159.story5"
              ],
              "sourceIds": [
                "source.wh159.ref1",
                "source.wh159.ref2",
                "source.wh159.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh159.think",
          "heading": "Your turn",
          "purpose": "The network carried letters in 1969. The Web later made it possible to follow links between pages on that network.",
          "modules": [
            {
              "id": "module.wh159.think1",
              "type": "prompt",
              "promptId": "prompt.wh159.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh159.think2",
              "type": "prompt",
              "promptId": "prompt.wh159.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh159.word1",
          "label": "network",
          "kind": "word",
          "primarySectionId": "section.wh159.story3",
          "definition": "A group of computers that can pass information to one another.",
          "gloss": "machines linked to share information",
          "featured": true,
          "claimIds": [
            "claim.wh159.story3"
          ],
          "sourceIds": [
            "source.wh159.ref1",
            "source.wh159.ref4",
            "source.wh159.ref5"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh159.story1",
        "section.wh159.story2",
        "section.wh159.story3",
        "section.wh159.story4",
        "section.wh159.story5",
        "section.wh159.think"
      ],
      "claimIds": [
        "claim.wh159.story1",
        "claim.wh159.story2",
        "claim.wh159.story3",
        "claim.wh159.story4",
        "claim.wh159.story5",
        "claim.wh159.clue1",
        "claim.wh159.clue2",
        "claim.wh159.clue3",
        "claim.wh159.finding"
      ],
      "sourceIds": [
        "source.wh159.ref1",
        "source.wh159.ref4",
        "source.wh159.ref5",
        "source.wh159.ref3",
        "source.wh159.ref10",
        "source.wh159.ref2",
        "source.wh159.ref6",
        "source.wh159.ref7",
        "source.wh159.ref9",
        "source.wh159.ref8"
      ],
      "mediaIds": [
        "media.wh159.hero"
      ],
      "promptIds": [
        "prompt.wh159.read",
        "prompt.wh159.apply"
      ],
      "heroMediaId": "media.wh159.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view of the UCLA lab during the October 1969 ARPANET test. The programmers checked each letter by phone."
    }
  ],
  "claims": [
    {
      "id": "claim.wh159.story1",
      "statement": "During the October 29, 1969 ARPANET test, Charley Kline and Bill Duvall used a telephone to check which letters had reached the Stanford Research Institute.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref1",
        "source.wh159.ref4",
        "source.wh159.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh159.story2",
      "statement": "Setting up ENIAC for a new problem originally took programmers days of planning, wiring and setting switches.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref3",
        "source.wh159.ref10"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh159.story3",
      "statement": "ARPANET carried the letters LO from UCLA to the Stanford Research Institute before the first login attempt failed.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref1",
        "source.wh159.ref4",
        "source.wh159.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh159.story4",
      "statement": "In March 1989, Tim Berners-Lee proposed linking documents to help people at CERN find information as staff and projects changed.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref2",
        "source.wh159.ref6",
        "source.wh159.ref7",
        "source.wh159.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh159.story5",
      "statement": "On April 30, 1993, CERN made its World Wide Web software free to use.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref1",
        "source.wh159.ref2",
        "source.wh159.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh159.clue1",
      "statement": "California, 1969 — The programmer at the receiving computer reported 114 followed by 117. In his code, L was 114 and O was 117.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref4",
        "source.wh159.ref6",
        "source.wh159.ref8",
        "source.wh159.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh159.clue2",
      "statement": "CERN’s first website, 1992 version — The Web project page offered a Help link for using a browser and a People link for finding project contributors.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref4",
        "source.wh159.ref6",
        "source.wh159.ref8",
        "source.wh159.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh159.clue3",
      "statement": "Two entries on the contributors’ page — Tim Berners-Lee wrote the browser for a computer called the NeXT. Nicola Pellow wrote the original line-mode browser.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref4",
        "source.wh159.ref6",
        "source.wh159.ref8",
        "source.wh159.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh159.finding",
      "statement": "The phone report settles the first check. The code 117 confirms that O arrived. For the second, follow People to the entry for Nicola Pellow. Help might sound tempting, but it explained how to use a browser. The Web let readers follow a link from the project to its creators.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref4",
        "source.wh159.ref6",
        "source.wh159.ref8",
        "source.wh159.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh159.ref1",
      "title": "Lo and behold: The internet | University of California",
      "publisher": "universityofcalifornia.edu",
      "url": "https://www.universityofcalifornia.edu/news/lo-and-behold-internet",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening paragraphs on the October 29, 1969 UCLA and Stanford Research Institute test identify Kline, LOGIN and the two letters. The paragraph after Kleinrock’s recollection names ARPANET.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh159.ref2",
      "title": "The birth of the Web – Home | CERN",
      "publisher": "home.cern",
      "url": "https://home.cern/science/computing/the-birth-of-the-web/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening account describes the 1989 scientific collaboration problem, the first website’s subject and host, and the April 30, 1993 public-domain release.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh159.ref3",
      "title": "ENIAC · Programmers at the controls",
      "publisher": "www.computerhistory.org",
      "url": "https://www.computerhistory.org/revolution/birth-of-computer/4/78",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. ENIAC programmers identifies Bilas and Jennings and their mathematics degrees. Both ENIAC being set up captions cover the many days spent planning, wiring and setting switches and the separate arithmetic units. ENIAC on a chip describes the original scale.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh159.ref4",
      "title": "Wired! | UCLA Magazine",
      "publisher": "UCLA Magazine",
      "url": "https://newsroom.ucla.edu/magazine/wired-internet-computer-networking",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Final account from the teletypewriter through the successful retry describes the telephone checks, the octal readings 114 and 117 for uppercase L and O, and the crash at G."
    },
    {
      "id": "source.wh159.ref5",
      "title": "The Day the Infant Internet Uttered its First Words | Leonard Kleinrock, UCLA",
      "publisher": "Leonard Kleinrock, UCLA",
      "url": "https://www.lk.cs.ucla.edu/internet_first_words.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Commentary accompanying the UCLA IMP log names Kline and Duvall, identifies the two host computers, and reports LO followed by a successful login later that night."
    },
    {
      "id": "source.wh159.ref6",
      "title": "A short history of the Web | CERN",
      "publisher": "CERN",
      "url": "https://home.cern/science/computing/the-birth-of-the-web/short-history-web/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. How the Web began describes the first browser and server, the red warning, the project page and links to server instructions. The Web extends credits Pellow. Going global dates the royalty-free release and counts known servers in late 1993."
    },
    {
      "id": "source.wh159.ref7",
      "title": "Information Management: A Proposal | Tim Berners-Lee, CERN",
      "publisher": "Tim Berners-Lee, CERN",
      "url": "https://www.w3.org/History/1989/proposal.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Losing Information at CERN explains staff turnover, missing records and questions about equipment dependencies. Linked information systems proposes related notes about projects, hardware and people."
    },
    {
      "id": "source.wh159.ref8",
      "title": "The World Wide Web project | W3C archive, November 1992",
      "publisher": "W3C archive, November 1992",
      "url": "https://www.w3.org/History/19921103-hypertext/hypertext/WWW/TheProject.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Help and People links distinguish browser assistance from the list of contributors in the 1992 snapshot of the project page."
    },
    {
      "id": "source.wh159.ref9",
      "title": "People involved in the WorldWideWeb project | W3C archive, November 1992",
      "publisher": "W3C archive, November 1992",
      "url": "https://www.w3.org/History/19921103-hypertext/hypertext/WWW/People.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The Nicola Pellow entry on the People page credits her with writing the original line-mode browser. The introduction gives CERN’s Geneva, Switzerland address."
    },
    {
      "id": "source.wh159.ref10",
      "title": "ENIAC programmers | Computer History Museum",
      "publisher": "Computer History Museum",
      "url": "https://www.computerhistory.org/revolution/birth-of-the-computer/4/78/317",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Object 102618640 dates the photograph of Bilas and Jennings at ENIAC’s main control panels to about 1946."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh159.read",
      "lessonId": "lesson.digital.computers-networks-and-web",
      "kind": "supported-selection",
      "required": true,
      "question": "How could Kline send letters before web pages existed?",
      "hint": "Look again at “Getting two computers talking”.",
      "explanation": "The distant computer received them over a network decades before the Web.",
      "options": [
        {
          "label": "His computer had an early copy of CERN’s Web software.",
          "feedback": "Look again at “Getting two computers talking”. Where did the letters LO end up?",
          "id": "option.wh159.choice2"
        },
        {
          "label": "The two letters stayed inside a single machine.",
          "feedback": "Look again at “Getting two computers talking”. Where did the letters LO end up?",
          "id": "option.wh159.choice3"
        },
        {
          "label": "A network already let two computers exchange information.",
          "feedback": "The distant computer received them over a network decades before the Web.",
          "id": "option.wh159.choice1"
        }
      ],
      "bestOptionId": "option.wh159.choice1"
    },
    {
      "id": "prompt.wh159.apply",
      "lessonId": "lesson.digital.computers-networks-and-web",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Your friend says a network and the Web are the same. How would you explain the difference using Kline’s story?",
      "hint": "Look again at “A web of links”. Think about what a link lets a reader do.",
      "explanation": "The network carried letters in 1969. The Web later made it possible to follow links between pages on that network."
    }
  ],
  "cards": [
    {
      "id": "card.wh159.story",
      "title": "The first website",
      "category": "artifact",
      "cardClass": "breakthrough",
      "date": {
        "startYear": 1940,
        "endYear": 1995,
        "display": "c. 1940–1995 CE",
        "approximate": true
      },
      "place": "California and CERN in Switzerland",
      "significance": "Readers could follow links from the Web project’s own page to instructions for setting up more sites.",
      "revealTitle": "The first website",
      "revealBody": "The first web server, the computer that supplied the pages, sat in Tim Berners-Lee’s office. A red note warned people to leave it running. Switch it off and even readers with a working network connection would have lost access to those pages.",
      "depictionLabel": "Reconstruction · The first website",
      "facts": [
        "The first website’s address was info.cern.ch.",
        "Berners-Lee ran it on a NeXT computer at CERN.",
        "Its project page linked to instructions for setting up a web server.",
        "By late 1993, researchers knew of more than 500 web servers."
      ],
      "lessonIds": [
        "lesson.digital.computers-networks-and-web"
      ],
      "sourceIds": [
        "source.wh159.ref1",
        "source.wh159.ref4",
        "source.wh159.ref5",
        "source.wh159.ref3",
        "source.wh159.ref10",
        "source.wh159.ref2",
        "source.wh159.ref6",
        "source.wh159.ref7",
        "source.wh159.ref9",
        "source.wh159.ref8"
      ],
      "mediaId": "media.wh159.hero",
      "unlockLessonId": "lesson.digital.computers-networks-and-web",
      "recallPrompt": "Why did a handwritten warning in red ink matter to people trying to read the first website?"
    }
  ],
  "media": [
    {
      "id": "media.wh159.hero",
      "locator": mediaLocator('media.wh159.hero'),
      "alt": "A student holds a black phone to his ear while pressing a key on a paper-fed terminal. Tall cabinets with tape reels fill the lab behind him.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The first website",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh159.ref1",
        "source.wh159.ref4",
        "source.wh159.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/digital-computers-networks-and-web.md#image-lifecycle"
    }
  ]
};
