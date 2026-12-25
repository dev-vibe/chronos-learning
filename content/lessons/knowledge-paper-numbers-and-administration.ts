import { mediaLocator } from '../shared/media-locator';
import type { AuthoredContentModule } from '../assemble';

export const wh52Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.knowledge.paper-numbers-and-administration",
      "status": "draft",
      "legacyAliases": [],
      "title": "Paper, Numbers, and Durable Knowledge",
      "masthead": "c. 100–650 CE",
      "place": "Han China and India",
      "chronology": {
        "startYear": 100,
        "endYear": 650,
        "display": "c. 100–650 CE",
        "approximate": true
      },
      "significance": "How do you send a complicated idea to someone you will never meet?",
      "learningOutcome": "A lighter writing surface helped people copy information. Rules for recording numbers helped people recover its meaning. Each solution had its own history.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh52.story1",
          "heading": "Making paper from rags",
          "purpose": "Connect the fibers in a worn cloth to the material of a new sheet.",
          "modules": [
            {
              "id": "module.wh52.story1",
              "type": "prose",
              "body": "Once a piece of cloth wore so thin that nobody could wear it, it still had something useful in it. The [[fibers]] that had held the cloth together could help hold together a page. In ancient China, papermakers used old rags and plants such as hemp to make sheets for writing.",
              "claimIds": [
                "claim.wh52.story1"
              ],
              "sourceIds": [
                "source.wh52.ref1",
                "source.wh52.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh52.story2",
          "heading": "Making a lighter page",
          "purpose": "Follow wet fibers onto a screen and compare the finished sheet with a bound book of wooden strips.",
          "modules": [
            {
              "id": "module.wh52.story2",
              "type": "prose",
              "body": "Imagine dipping a screen into a tub of water full of beaten hemp fibers. Lift it out level. Water runs through the little holes. A thin layer of fibers stays behind. As it dries, the tangled fibers hold together in a sheet. That’s one way historians think early papermakers worked.\n\nNow imagine packing a book for a trip. In Han China, a book could be a bundle of thin wooden strips, each with a column of writing. People tied the strips together and rolled them up. A roll of paper could carry the same words and weigh much less.",
              "claimIds": [
                "claim.wh52.story2",
                "claim.wh52.strips"
              ],
              "sourceIds": [
                "source.wh52.ref3",
                "source.wh52.ref1",
                "source.wh52.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh52.story3",
          "heading": "Cai Lun and the Han court",
          "purpose": "Read the report and the earlier material find together, then follow a use for the new writing surface.",
          "modules": [
            {
              "id": "module.wh52.story3",
              "type": "prose",
              "body": "In 105 CE, an official named Cai Lun told the Han emperor how to make paper. That’s the story a historian wrote down centuries later. For a long time, people gave him credit for inventing it.\n\nThen archaeologists dug up scraps of paper at an old post station near Dunhuang, in northwestern China. Researchers date those scraps well before 105 CE. The history gives us the official’s name. We don’t know the names of the people who made those scraps.\n\nOver the centuries, more and more books took the form of paper scrolls. As scholars translated Buddhist teachings into Chinese, scribes had to write out copy after copy by hand.",
              "claimIds": [
                "claim.wh52.story3",
                "claim.wh52.xuanquan",
                "claim.wh52.copying"
              ],
              "sourceIds": [
                "source.wh52.ref5",
                "source.wh52.ref4",
                "source.wh52.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh52.story4",
          "heading": "Numbers in a poem",
          "purpose": "Introduce Aryabhata’s problem and let a reader use a small part of his system.",
          "modules": [
            {
              "id": "module.wh52.story4",
              "type": "prose",
              "body": "You could copy every letter of a poem perfectly and still miss a number hidden in it.\n\nNearly four centuries after Cai Lun’s report, a mathematician in India named Aryabhata put a whole table of numbers into a single verse. His Sanskrit book on math and astronomy, the Aryabhatiya, is usually dated to around 499 CE. It names a center of learning called Kusumapura.\n\nHow could so many numbers fit? Aryabhata gave each consonant a value. The vowel that went with it told you how much to multiply by. Try saying 4,320,000 out loud. In a verse about the Sun, Aryabhata fit that whole number into two syllables.",
              "claimIds": [
                "claim.wh52.story4",
                "claim.wh52.scale",
                "claim.wh52.verse"
              ],
              "sourceIds": [
                "source.wh52.ref2",
                "source.wh52.ref7",
                "source.wh52.ref6",
                "source.wh52.ref9",
                "source.wh52.ref8"
              ]
            },
            {
              "id": "module.wh52.decode",
              "type": "knowledge",
              "eyebrow": "Aryabhatiya · Verse 1.12",
              "title": "Reading makhi",
              "body": "Try a smaller number from a different verse. It gives 24 numbers for working with angles. The first is “makhi”. Split it into two syllables, “ma” and “khi”. In this spelling, the two letters “kh” stand for one consonant.",
              "items": [
                {
                  "label": "ma",
                  "detail": "The m is worth 25. The vowel a tells you to multiply by 1. You still have 25."
                },
                {
                  "label": "khi",
                  "detail": "The kh is worth 2. The vowel i tells you to multiply by 100. That gives you 200."
                },
                {
                  "label": "makhi",
                  "detail": "Add the two parts. You get 25 + 200 = 225."
                }
              ],
              "claimIds": [
                "claim.wh52.verse",
                "claim.wh52.scale"
              ],
              "sourceIds": [
                "source.wh52.ref6",
                "source.wh52.ref8",
                "source.wh52.ref9",
                "source.wh52.ref7",
                "source.wh52.ref2"
              ]
            },
            {
              "id": "module.wh52.phakhi",
              "type": "prose",
              "body": "Now try the third entry, “phakhi”. You already know the ending. The first syllable, “pha”, is worth 22. Work out the total before you read on.\n\nThe same “khi” gives you the same 200. Add 22 and you get 222. You’ve just read two numbers from a poem about fifteen hundred years old.",
              "claimIds": [
                "claim.wh52.verse",
                "claim.wh52.story4"
              ],
              "sourceIds": [
                "source.wh52.ref6",
                "source.wh52.ref8",
                "source.wh52.ref9",
                "source.wh52.ref7",
                "source.wh52.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh52.story5",
          "heading": "Learning to read a number",
          "purpose": "Separate decimal place value from vowel multipliers, then trace the work to a later reader.",
          "modules": [
            {
              "id": "module.wh52.story5",
              "type": "prose",
              "body": "Try swapping the digits in 35 to make 53. Follow the 3. It was worth thirty and now it’s worth three. That’s [[place value]]. Aryabhata explained in another part of his book that each place is worth ten times the one before it.\n\nIn the poem, you can leave a consonant right where it is. Say “kha” and you have two. Change the vowel to make “khi” and you have two hundred.",
              "claimIds": [
                "claim.wh52.story5",
                "claim.wh52.scale"
              ],
              "sourceIds": [
                "source.wh52.ref6",
                "source.wh52.ref7",
                "source.wh52.ref2",
                "source.wh52.ref9"
              ]
            },
            {
              "id": "module.wh52.reader",
              "type": "prose",
              "body": "In 629 CE, more than a century after Aryabhata, a mathematician we call Bhaskara I wrote a guide to Aryabhata’s book.\n\nThink back to the papermaker lifting the screen. A light sheet made it easier to carry a copy. Suppose someone had handed you a perfect copy of “makhi” yesterday. Would you have seen 225?",
              "claimIds": [
                "claim.wh52.commentary",
                "claim.wh52.transmission",
                "claim.wh52.story4",
                "claim.wh52.verse",
                "claim.wh52.strips"
              ],
              "sourceIds": [
                "source.wh52.ref10",
                "source.wh52.ref4",
                "source.wh52.ref9",
                "source.wh52.ref2",
                "source.wh52.ref7",
                "source.wh52.ref6",
                "source.wh52.ref8",
                "source.wh52.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh52.think",
          "heading": "Your turn",
          "purpose": "Use the vowel rule to explain why a difference between copies matters to a reader.",
          "modules": [
            {
              "id": "module.wh52.think1",
              "type": "prompt",
              "promptId": "prompt.wh52.read",
              "claimIds": [
                "claim.wh52.scale",
                "claim.wh52.verse"
              ],
              "sourceIds": [
                "source.wh52.ref6",
                "source.wh52.ref7",
                "source.wh52.ref2",
                "source.wh52.ref9",
                "source.wh52.ref8"
              ]
            },
            {
              "id": "module.wh52.think2",
              "type": "prompt",
              "promptId": "prompt.wh52.apply",
              "claimIds": [
                "claim.wh52.scale",
                "claim.wh52.story5",
                "claim.wh52.transmission"
              ],
              "sourceIds": [
                "source.wh52.ref6",
                "source.wh52.ref7",
                "source.wh52.ref2",
                "source.wh52.ref9",
                "source.wh52.ref4",
                "source.wh52.ref10"
              ]
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh52.word1",
          "label": "fibers",
          "kind": "word",
          "primarySectionId": "section.wh52.story1",
          "definition": "Tiny strands that can be spun into thread or tangled together to make paper.",
          "gloss": "thin strands of material",
          "featured": true,
          "claimIds": [
            "claim.wh52.story1",
            "claim.wh52.story2"
          ],
          "sourceIds": [
            "source.wh52.ref1",
            "source.wh52.ref4",
            "source.wh52.ref3"
          ]
        },
        {
          "id": "term.wh52.place-value",
          "label": "place value",
          "kind": "word",
          "primarySectionId": "section.wh52.story5",
          "definition": "The value a digit has because of where it sits in a number. In 35 the 3 means three tens, while in 53 it means three ones.",
          "gloss": "what a digit is worth in its position",
          "featured": true,
          "claimIds": [
            "claim.wh52.story5"
          ],
          "sourceIds": [
            "source.wh52.ref6",
            "source.wh52.ref7"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh52.story1",
        "section.wh52.story2",
        "section.wh52.story3",
        "section.wh52.story4",
        "section.wh52.story5",
        "section.wh52.think"
      ],
      "claimIds": [
        "claim.wh52.story1",
        "claim.wh52.story2",
        "claim.wh52.strips",
        "claim.wh52.story3",
        "claim.wh52.xuanquan",
        "claim.wh52.copying",
        "claim.wh52.story4",
        "claim.wh52.scale",
        "claim.wh52.verse",
        "claim.wh52.story5",
        "claim.wh52.commentary",
        "claim.wh52.transmission"
      ],
      "sourceIds": [
        "source.wh52.ref1",
        "source.wh52.ref2",
        "source.wh52.ref3",
        "source.wh52.ref4",
        "source.wh52.ref5",
        "source.wh52.ref6",
        "source.wh52.ref7",
        "source.wh52.ref8",
        "source.wh52.ref9",
        "source.wh52.ref10"
      ],
      "mediaIds": [
        "media.wh52.screen"
      ],
      "promptIds": [
        "prompt.wh52.read",
        "prompt.wh52.apply"
      ],
      "heroMediaId": "media.wh52.screen",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "A wet screen can catch the fibers that become a sheet. The papermaker and workshop are imagined."
    }
  ],
  "claims": [
    {
      "id": "claim.wh52.story1",
      "statement": "Chinese papermakers could use hemp fibers and worn cloth to make paper.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh52.ref1",
        "source.wh52.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.story2",
      "statement": "One reconstruction of early Chinese papermaking uses a screen to lift wet hemp pulp from a vat and form a sheet as it drains and dries.",
      "kind": "reconstruction",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh52.ref3",
        "source.wh52.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.strips",
      "statement": "Paper gave writers a lighter alternative to books of wooden or bamboo strips tied together and rolled up.",
      "kind": "interpretation",
      "certainty": "high",
      "sourceIds": [
        "source.wh52.ref4",
        "source.wh52.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.story3",
      "statement": "A later history credits the Han official Cai Lun with reporting papermaking to the emperor in 105 CE.",
      "kind": "later-tradition",
      "certainty": "high",
      "sourceIds": [
        "source.wh52.ref5",
        "source.wh52.ref4",
        "source.wh52.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.xuanquan",
      "statement": "Archaeologists found paper at the Xuanquan post near Dunhuang that researchers date earlier than 105 CE.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh52.ref5",
        "source.wh52.ref3",
        "source.wh52.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.copying",
      "statement": "In China, paper scrolls gradually gained ground while demand grew for handwritten copies of Buddhist texts.",
      "kind": "interpretation",
      "certainty": "high",
      "sourceIds": [
        "source.wh52.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.story4",
      "statement": "Aryabhata’s Sanskrit work on mathematics and astronomy, associated with Kusumapura in India, is usually dated to about 499 CE.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh52.ref2",
        "source.wh52.ref7",
        "source.wh52.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.scale",
      "statement": "In the opening verses, consonants carry numbers and vowels supply multipliers. This packs even a count of 4,320,000 solar revolutions into two syllables.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh52.ref6",
        "source.wh52.ref7",
        "source.wh52.ref2",
        "source.wh52.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.verse",
      "statement": "The first and third of 24 entries in a verse about angles read makhi and phakhi, encoding 225 and 222.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh52.ref6",
        "source.wh52.ref8",
        "source.wh52.ref9",
        "source.wh52.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.story5",
      "statement": "In the mathematics section each successive place is worth ten times the previous one.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh52.ref6",
        "source.wh52.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.commentary",
      "statement": "In 629 CE Bhaskara I wrote a commentary on Aryabhata’s work.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh52.ref10"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh52.transmission",
      "statement": "A copy can preserve a sequence of sounds while a later reader still needs to learn the rules to recover a number.",
      "kind": "interpretation",
      "certainty": "high",
      "sourceIds": [
        "source.wh52.ref4",
        "source.wh52.ref9",
        "source.wh52.ref10"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh52.ref1",
      "title": "Paper in Ancient China",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/article/1120/paper-in-ancient-china/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Mark Cartwright (2017), popular overview. “The Invention of Paper”, opening three paragraphs on early hemp, strips, screens and rags. Use for materials and relative weight only. Omit the speculative laundry story.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh52.ref2",
      "title": "Aryabhata the Elder",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Aryabhata_I/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Biography, paragraphs on the age statement, Kusumapura, composition of the introduction and 33 consonants. Use the conventional date with care. The location of his birth and the marks he used for arithmetic are uncertain.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh52.ref3",
      "title": "Early Papermaking",
      "publisher": "Robert C. Williams Museum of Papermaking, Georgia Tech",
      "url": "https://paper.gatech.edu/early-papermaking",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. “The Birth of Papermaking”, paragraphs 1–2, and “Early Papermaking in China”, paragraph 1. Corroborates a pre-105 find near Dunhuang. The cloth screen and method of dipping it are a reconstruction.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh52.ref4",
      "title": "The History of the Book in China",
      "publisher": "Oxford University Press, hosted by Princeton University",
      "url": "https://commons.princeton.edu/rbwg/wp-content/uploads/sites/141/2019/09/History-of-the-Book-in-China.pdf",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. J. S. Edgren, The Oxford Companion to the Book (2010), chapter 40, §1, PDF pp. 1 and 3. Bound strips, Cai Lun’s report, varied materials, gradual adoption of paper scrolls and copying Buddhist works. No instantaneous switch.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh52.ref5",
      "title": "Review on the debate of paper history during recent 30 years in China",
      "publisher": "International Association of Paper Historians",
      "url": "https://www.paperhistory.org/Archive/iph2-2011.pdf",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Pan Jixing, Paper History 15(2), 2011, p. 6, opening and Table I, row 8. Identifies the later Han history and proposes a Western Han date for Xuanquan. A participant’s account of a dispute. Avoid priority claims and exact dating.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh52.ref6",
      "title": "Āryabhaṭa, Āryabhaṭīya",
      "publisher": "Göttingen Register of Electronic Texts in Indian Languages",
      "url": "https://gretil.sub.uni-goettingen.de/gretil/corpustei/transformations/html/sa_AryabhaTa-AryabhaTIya.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. T. Hayashi’s Sanskrit transcription based on K. S. Shukla’s INSA edition (1976), AB_1.2–3, AB_1.12 and AB_2.1–2. Check the two ancient number expressions against independent readings. The electronic edition is CC BY-NC-SA 4.0. No page, table or edition markup reproduced.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh52.ref7",
      "title": "The Āryabhaṭīya of Āryabhaṭa",
      "publisher": "University of Chicago Press, scan hosted by Wilbour Hall",
      "url": "https://wilbourhall.org/pdfs/aryabhatiyaEnglish.pdf",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Walter Eugene Clark, translation with notes (1930), pp. 7–9 and 19, II.1–2 and III.10 with notes. Distinguish Clark’s interpretation from the verses. His I.1 and I.10 correspond to GRETIL 1.3 and 1.12.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh52.ref8",
      "title": "Jyotpatti • Trigonometry in India",
      "publisher": "HOMI workshop, IIT Gandhinagar",
      "url": "https://sites.iitgn.ac.in/homi/assets/files/PRESENTATIONS_HistoryofTrig-1.pdf",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. K. Ramasubramanian and Clemency Montelle, 13 February 2024, slides 28–29. Verse and 24 sine differences, distinct from cumulative values. Read only entries 1 and 3 for the activity.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh52.ref9",
      "title": "Trig tables in verse",
      "publisher": "Math in the Media, hosted by Stony Brook University",
      "url": "https://www.math.stonybrook.edu/~tony/whatsnew/jun02/06-2002-media.html",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. June 2002, consonant and vowel tables and worked rows for makhi and phakhi. Cross-check against the Sanskrit edition and the IIT lecture. Entry 2 has a different spelling here and is excluded.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh52.ref10",
      "title": "Bhaskara I",
      "publisher": "MacTutor, University of St Andrews",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Bhaskara_I/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Biography, paragraph beginning “In 629” after the sine table. Supports the date and existence of a commentary. Avoid claims about its exact scope, the school’s location or direct contact with Aryabhata.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh52.read",
      "lessonId": "lesson.knowledge.paper-numbers-and-administration",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Aryabhata use different vowels with a consonant?",
      "hint": "Look again at “Numbers in a poem”.",
      "explanation": "The vowel told a reader how much to multiply the consonant’s value by.",
      "options": [
        {
          "label": "He could tell readers where a verse ended.",
          "feedback": "Look again at “Numbers in a poem”. Think about how he fit large numbers into a short verse.",
          "id": "option.wh52.choice3"
        },
        {
          "label": "He could change the size of the number it meant.",
          "feedback": "The vowel told a reader how much to multiply the consonant’s value by.",
          "id": "option.wh52.choice1"
        },
        {
          "label": "He could show which syllable to stress.",
          "feedback": "Look again at “Numbers in a poem”. Think about how he fit large numbers into a short verse.",
          "id": "option.wh52.choice2"
        }
      ],
      "bestOptionId": "option.wh52.choice1"
    },
    {
      "id": "prompt.wh52.apply",
      "lessonId": "lesson.knowledge.paper-numbers-and-administration",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine two copies of Aryabhata’s verse differ by just one vowel. Why might the mistake matter to someone studying the stars?",
      "hint": "Look again at “Learning to read a number”. Think about what happens when thirty becomes three.",
      "explanation": "The student could read a very different number and get a different answer to a calculation."
    }
  ],
  "cards": [
    {
      "id": "card.wh52.papermaking",
      "title": "The Papermaker’s Screen",
      "category": "invention",
      "cardClass": "foundation",
      "date": {
        "startYear": 100,
        "endYear": 200,
        "display": "c. 100–200 CE",
        "approximate": true
      },
      "place": "Han China",
      "significance": "A roll of paper could carry the same words as a bundle of wooden strips and weigh much less.",
      "revealTitle": "From rags to a scroll",
      "revealBody": "You followed the fibers of a worn rag into a sheet of paper. Then you learned the rule that lets a reader find 225 in just two syllables of an Indian poem.",
      "depictionLabel": "Reconstruction of early papermaking in China",
      "facts": [
        "Papermakers could reuse the fibers in old cloth.",
        "Water drained through the screen. A thin layer of wet fibers stayed behind and dried into a sheet.",
        "Scraps found near Dunhuang are older than Cai Lun’s famous report to the emperor in 105 CE."
      ],
      "lessonIds": [
        "lesson.knowledge.paper-numbers-and-administration"
      ],
      "sourceIds": [
        "source.wh52.ref1",
        "source.wh52.ref3",
        "source.wh52.ref4",
        "source.wh52.ref5",
        "source.wh52.ref6",
        "source.wh52.ref9"
      ],
      "mediaId": "media.wh52.screen",
      "unlockLessonId": "lesson.knowledge.paper-numbers-and-administration",
      "recallPrompt": "When a papermaker lifted the screen, what went through it and what stayed behind?"
    }
  ],
  "media": [
    {
      "id": "media.wh52.screen",
      "locator": mediaLocator('media.wh52.screen'),
      "alt": "A worker lifts a screen above a vat. Water streams through while a pale mat of fibers stays on top.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Lifting a sheet of paper",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh52.ref1",
        "source.wh52.ref3"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/knowledge-paper-numbers-and-administration.md#image-lifecycle"
    }
  ]
};
