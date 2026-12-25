import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh153Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.holocaust.persecution-to-genocide",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Holocaust: Persecution to Genocide",
      "masthead": "1933–1945 CE",
      "place": "Warsaw and German-occupied Europe",
      "chronology": {
        "startYear": 1933,
        "endYear": 1945,
        "display": "1933–1945 CE",
        "approximate": false
      },
      "significance": "Why would people trapped in a ghetto spend precious time saving scraps of paper?",
      "learningOutcome": "As Nazi Germany and its collaborators set out to destroy Jewish life, Jewish residents kept a record of what was happening and who they were.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh153.story1",
          "heading": "A milk can in the ruins",
          "purpose": "Ask why anyone would hide papers twice beneath the same school.",
          "modules": [
            {
              "id": "module.wh153.story1",
              "type": "prose",
              "body": "On December 1, 1950, construction workers clearing rubble in Warsaw, Poland, uncovered two metal milk cans. Sealed inside were some 8,000 pages of writing.\n\nFour years earlier, searchers had dug up ten boxes of papers at the very same address. A Jewish school had once stood there. Why had people gone back to hide even more?",
              "claimIds": [
                "claim.wh153.story1"
              ],
              "sourceIds": [
                "source.wh153.ref1",
                "source.wh153.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh153.story2",
          "heading": "Forced into the ghetto",
          "purpose": "Trace how German persecution changed the lives of Jewish families and the work of one school.",
          "modules": [
            {
              "id": "module.wh153.story2",
              "type": "prose",
              "body": "After the Nazis took power in Germany in 1933, they used laws and violence to drive Jews out of jobs and strip them of rights. Germany invaded Poland in September 1939. As German armies conquered more of Europe, millions more Jews came under Nazi rule.\n\nIn Warsaw, German officials forced Jewish families into a crowded district called a ghetto. In November 1940 they sealed it off behind a wall. Food rations were too small to live on. Disease spread.\n\nAt the school on Nowolipki Street in the ghetto, two former pupils, Nachum Grzywacz and Dawid Graber, worked in a kitchen that fed children.",
              "claimIds": [
                "claim.wh153.story2"
              ],
              "sourceIds": [
                "source.wh153.ref2",
                "source.wh153.ref4",
                "source.wh153.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh153.story3",
          "heading": "A secret team of writers",
          "purpose": "Show what everyday records could tell future readers about Jewish life under German rule.",
          "modules": [
            {
              "id": "module.wh153.story3",
              "type": "prose",
              "body": "Their teacher, Izrael Lichtensztajn, invited them to help with another task. In secret, they sorted papers for a group called Oneg Shabbat. The group took its name from its meetings on the Jewish Sabbath.\n\nHistorian Emanuel Ringelblum wanted future readers to know how Jewish families lived under German orders. His team’s [[archive]] included drawings and photographs. Ration cards showed how little food families were allowed. The team even saved doorbell codes. With so many people sharing one apartment, visitors needed to know which ring meant which family.",
              "claimIds": [
                "claim.wh153.story3"
              ],
              "sourceIds": [
                "source.wh153.ref1",
                "source.wh153.ref4",
                "source.wh153.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh153.story4",
          "heading": "The truth about deportation",
          "purpose": "Connect mass shootings and deportations to the Nazi policy of genocide and compare two kinds of evidence.",
          "modules": [
            {
              "id": "module.wh153.story4",
              "type": "prose",
              "body": "After Germany invaded the Soviet Union in June 1941, German units and local collaborators shot entire Jewish communities. That autumn Nazi leaders began planning to murder all the Jews of Europe. This deliberate effort to destroy a people was genocide.\n\nFrom July to September 1942, German forces and their helpers deported about 265,000 Jews from Warsaw. They forced them onto trains to Treblinka, a killing center where the Germans murdered almost everyone who arrived.\n\nThe team saved German posters announcing the deportations. Beside those orders they kept messages from people waiting for the trains. Their pleas for help let us hear what mattered to them in those hours.",
              "claimIds": [
                "claim.wh153.story4"
              ],
              "sourceIds": [
                "source.wh153.ref1",
                "source.wh153.ref2",
                "source.wh153.ref5"
              ]
            },
            {
              "id": "module.wh153.evidence",
              "type": "knowledge",
              "eyebrow": "Who was at 6 Niska Street?",
              "title": "Who was at 6 Niska Street?",
              "body": "Can we add the Bams to a list of passengers on a deportation train from Płońsk, Poland? Check what each clue actually tells us.",
              "items": [
                {
                  "label": "The milk cans",
                  "detail": "The two airtight cans held papers buried in Warsaw. Does the place where a record was buried tell us where its writer lived?"
                },
                {
                  "label": "Postcards and notes",
                  "detail": "In December 1942, people threw messages from trains taking Jews from Płońsk to Auschwitz. Railway workers helped the messages reach the Warsaw archive."
                },
                {
                  "label": "A message dated December 16",
                  "detail": "An unidentified writer traveling with family asked relatives in Warsaw to visit the Bams at 6 Niska Street and pass along greetings."
                }
              ],
              "sourceIds": [
                "source.wh153.ref1",
                "source.wh153.ref3",
                "source.wh153.ref7"
              ],
              "claimIds": [
                "claim.wh153.clue1",
                "claim.wh153.clue2",
                "claim.wh153.clue3",
                "claim.wh153.finding"
              ]
            },
            {
              "id": "module.wh153.finding",
              "type": "prose",
              "body": "The writer was on the train. The Bams were people the writer hoped to reach in Warsaw. The message gives us no reason to list them as passengers. It preserves a connection a passenger list would miss, even though we lack the writer’s name and cannot tell whether the greeting arrived.",
              "sourceIds": [
                "source.wh153.ref1",
                "source.wh153.ref3",
                "source.wh153.ref7"
              ],
              "claimIds": [
                "claim.wh153.clue1",
                "claim.wh153.clue2",
                "claim.wh153.clue3",
                "claim.wh153.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh153.story5",
          "heading": "What the searchers found",
          "purpose": "Follow Nachum’s own words from the school cellar to the people he hoped would remember him.",
          "modules": [
            {
              "id": "module.wh153.story5",
              "type": "prose",
              "body": "On August 3, 1942, the teacher and his two former pupils finished burying ten tin boxes in the school cellar. Nachum, aged 17, put his diary and a message in the last box. He died during the deportations that summer.\n\nAs more accounts came in, the team filled the milk cans. They probably buried them early in 1943.\n\nBy 1945, Nazi Germany and its allies and collaborators had murdered six million Jews in the Holocaust. Two surviving team members helped searchers find the boxes in 1946. The cans surfaced four years later. A third collection is still missing.\n\nOn one recovered page, Nachum Grzywacz asked his readers to remember his name.",
              "claimIds": [
                "claim.wh153.story5"
              ],
              "sourceIds": [
                "source.wh153.ref1",
                "source.wh153.ref3",
                "source.wh153.ref4",
                "source.wh153.ref6",
                "source.wh153.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh153.think",
          "heading": "Your turn",
          "purpose": "A personal message would let visitors hear what mattered to a person being taken away.",
          "modules": [
            {
              "id": "module.wh153.think1",
              "type": "prompt",
              "promptId": "prompt.wh153.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh153.think2",
              "type": "prompt",
              "promptId": "prompt.wh153.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh153.word1",
          "label": "archive",
          "kind": "word",
          "primarySectionId": "section.wh153.story3",
          "definition": "Documents, pictures and other records kept so people can study them later.",
          "gloss": "collection of records",
          "featured": true,
          "claimIds": [
            "claim.wh153.story3"
          ],
          "sourceIds": [
            "source.wh153.ref1",
            "source.wh153.ref4",
            "source.wh153.ref5"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh153.story1",
        "section.wh153.story2",
        "section.wh153.story3",
        "section.wh153.story4",
        "section.wh153.story5",
        "section.wh153.think"
      ],
      "claimIds": [
        "claim.wh153.story1",
        "claim.wh153.story2",
        "claim.wh153.story3",
        "claim.wh153.story4",
        "claim.wh153.story5",
        "claim.wh153.clue1",
        "claim.wh153.clue2",
        "claim.wh153.clue3",
        "claim.wh153.finding"
      ],
      "sourceIds": [
        "source.wh153.ref1",
        "source.wh153.ref3",
        "source.wh153.ref2",
        "source.wh153.ref4",
        "source.wh153.ref5",
        "source.wh153.ref6",
        "source.wh153.ref8",
        "source.wh153.ref7"
      ],
      "mediaIds": [
        "media.wh153.hero"
      ],
      "promptIds": [
        "prompt.wh153.read",
        "prompt.wh153.apply"
      ],
      "heroMediaId": "media.wh153.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined scene of Izrael Lichtensztajn and two former pupils packing the first part of the secret archive in the Warsaw ghetto, August 1942."
    }
  ],
  "claims": [
    {
      "id": "claim.wh153.story1",
      "statement": "On December 1, 1950, construction workers uncovered two milk cans of documents at the site of a former Warsaw school.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh153.ref1",
        "source.wh153.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh153.story2",
      "statement": "In November 1940 German authorities sealed off the Warsaw ghetto, where official food rations were too small to sustain life.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh153.ref2",
        "source.wh153.ref4",
        "source.wh153.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh153.story3",
      "statement": "Teacher Izrael Lichtensztajn recruited Nachum Grzywacz and Dawid Graber to help organize the secret Warsaw ghetto archive.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh153.ref1",
        "source.wh153.ref4",
        "source.wh153.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh153.story4",
      "statement": "From July to September 1942 German forces and their helpers deported about 265,000 Jews from Warsaw to the Treblinka killing center.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh153.ref1",
        "source.wh153.ref2",
        "source.wh153.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh153.story5",
      "statement": "Nachum Grzywacz placed his own account in the last of ten boxes hidden beneath the school in August 1942.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh153.ref1",
        "source.wh153.ref3",
        "source.wh153.ref4",
        "source.wh153.ref6",
        "source.wh153.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh153.clue1",
      "statement": "The milk cans — The two airtight cans held papers buried in Warsaw. Does the place where a record was buried tell us where its writer lived?",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh153.ref1",
        "source.wh153.ref3",
        "source.wh153.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh153.clue2",
      "statement": "Postcards and notes — In December 1942, people threw messages from trains taking Jews from Płońsk to Auschwitz. Railway workers helped the messages reach the Warsaw archive.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh153.ref1",
        "source.wh153.ref3",
        "source.wh153.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh153.clue3",
      "statement": "A message dated December 16 — An unidentified writer traveling with family asked relatives in Warsaw to visit the Bams at 6 Niska Street and pass along greetings.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh153.ref1",
        "source.wh153.ref3",
        "source.wh153.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh153.finding",
      "statement": "The writer was on the train. The Bams were people the writer hoped to reach in Warsaw. The message gives us no reason to list them as passengers. It preserves a connection a passenger list would miss, even though we lack the writer’s name and cannot tell whether the greeting arrived.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh153.ref1",
        "source.wh153.ref3",
        "source.wh153.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh153.ref1",
      "title": "The Oneg Shabbat Archive | Holocaust Encyclopedia",
      "publisher": "encyclopedia.ushmm.org",
      "url": "https://encyclopedia.ushmm.org/content/en/article/the-oneg-shabbat-archive",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening and ‘The Archivists’ explain the Sabbath meetings and Ringelblum’s network. ‘Creating a Historical Record’ lists drawings, food cards, doorbell codes, German notices and personal appeals. ‘Burying the Archive’ and ‘Recovering the Archive’ identify the school, ten boxes, two cans, surviving search leaders and missing third collection.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh153.ref2",
      "title": "How did the Nazis and their collaborators implement the Holocaust? | Holocaust Encyclopedia",
      "publisher": "encyclopedia.ushmm.org",
      "url": "https://encyclopedia.ushmm.org/content/en/question/how-did-the-nazis-and-their-collaborators-implement-the-holocaust",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. ‘Persecution of Jews in the 1930s’ and ‘World War II’ cover laws, coercion and occupation. ‘Systematic Mass Murder of Jews’ dates the invasion of the Soviet Union, escalation of shootings, planning for genocide across Europe and killing centers.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh153.ref3",
      "title": "68th anniversary of discovering the second part of the Ringelblum Archive | Jewish Historical Institute",
      "publisher": "Jewish Historical Institute",
      "url": "https://www.jhi.pl/en/articles/68th-anniversary-of-discovering-the-second-part-of-the-ringelblum-archive,404",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Anna Majchrowska’s opening and the account of construction at 68 Nowolipki identify the December 1950 chance discovery. The paragraphs following the photograph of the can compare preservation in airtight cans with the earlier find and give the approximate page count."
    },
    {
      "id": "source.wh153.ref4",
      "title": "Monday, August 3, 4 p.m. “We’ll be burying the last part in a moment” | Jewish Historical Institute",
      "publisher": "Jewish Historical Institute",
      "url": "https://www.jhi.pl/en/articles/monday-august-3-4-pm-well-be-burying-the-last-part-in-a-moment,6184",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Anna Majchrowska’s profiles of Nachum Grzywacz and Dawid Graber describe the kitchen, recruitment, sorting and packing. Nachum’s July 30 testament asks readers to remember his name. His profile records his diary in the last box and his death that summer. The opening dates the burial to August 3, 1942."
    },
    {
      "id": "source.wh153.ref5",
      "title": "Warsaw Ghetto in World War II: History & Daily Life | Holocaust Encyclopedia",
      "publisher": "Holocaust Encyclopedia",
      "url": "https://encyclopedia.ushmm.org/content/en/article/warsaw",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The October 1940 decree and November closure paragraphs describe the guarded wall. The food allotment passage explains starvation and disease. The July 22 to September 21, 1942 account gives about 265,000 deportees to Treblinka."
    },
    {
      "id": "source.wh153.ref6",
      "title": "Introduction to the Holocaust: What was the Holocaust? | Holocaust Encyclopedia",
      "publisher": "Holocaust Encyclopedia",
      "url": "https://encyclopedia.ushmm.org/content/en/article/introduction-to-the-holocaust",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening definition and key facts identify Nazi Germany, allies and collaborators, the period 1933–1945 and the murder of six million European Jews."
    },
    {
      "id": "source.wh153.ref7",
      "title": "Jews in Płońsk | Jewish Historical Institute",
      "publisher": "Jewish Historical Institute",
      "url": "https://www.jhi.pl/en/articles/jews-in-plonsk,141",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Olga Szymańska’s ‘Letters from Płońsk’ traces postcards and notes to the Warsaw archive via railway workers. The first December 16, 1942 message, from an unidentified sender, asks family to pass greetings to the Bams at 6 Niska Street."
    },
    {
      "id": "source.wh153.ref8",
      "title": "Discovering second part of Archive | Jewish Historical Institute",
      "publisher": "Jewish Historical Institute",
      "url": "https://www.jhi.pl/en/articles/discovering-second-part-of-archive,66",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Eleonora Bergman compares damp box contents to sealed cans, estimates nearly 8,000 pages and cards and explains that the burial date is inferred from the dates on documents."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh153.read",
      "lessonId": "lesson.holocaust.persecution-to-genocide",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did the Warsaw team save drawings and ration cards alongside German orders?",
      "hint": "Look again at “A secret team of writers”.",
      "explanation": "Everyday papers preserved parts of Jewish life that official orders left out.",
      "options": [
        {
          "label": "They planned to trade the entire collection for more food.",
          "feedback": "Look again at “A secret team of writers”. What would you learn from seeing a family’s food allowance?",
          "id": "option.wh153.choice3"
        },
        {
          "label": "They wanted people to know how families lived under those orders.",
          "feedback": "Everyday papers preserved parts of Jewish life that official orders left out.",
          "id": "option.wh153.choice1"
        },
        {
          "label": "They needed the drawings to get permission to leave Warsaw.",
          "feedback": "Look again at “A secret team of writers”. What would you learn from seeing a family’s food allowance?",
          "id": "option.wh153.choice2"
        }
      ],
      "bestOptionId": "option.wh153.choice1"
    },
    {
      "id": "prompt.wh153.apply",
      "lessonId": "lesson.holocaust.persecution-to-genocide",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a museum displays a deportation order. What would a message written by someone waiting for the train add to the display?",
      "hint": "Look again at “The truth about deportation”. Think about who wrote each piece of paper.",
      "explanation": "A personal message would let visitors hear what mattered to a person being taken away."
    }
  ],
  "cards": [
    {
      "id": "card.wh153.story",
      "title": "The Oneg Shabbat archive",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1933,
        "endYear": 1945,
        "display": "1933–1945 CE",
        "approximate": false
      },
      "place": "Warsaw and German-occupied Europe",
      "significance": "Jewish writers in the Warsaw ghetto preserved evidence of genocide alongside records of the lives people built under persecution.",
      "revealTitle": "The Oneg Shabbat archive",
      "revealBody": "The milk cans were sealed tight. They protected the pages inside better than the tin boxes, where damp had damaged some papers. Both discoveries came from the same school cellar.",
      "depictionLabel": "Reconstruction · The Oneg Shabbat archive",
      "facts": [
        "Oneg Shabbat took its name from secret meetings on the Sabbath.",
        "Two former pupils sorted documents at the school where they worked in a children’s kitchen.",
        "The ten boxes included a diary by seventeen-year-old Nachum Grzywacz.",
        "The milk cans held about 8,000 pages. A third part of the archive is still missing."
      ],
      "lessonIds": [
        "lesson.holocaust.persecution-to-genocide"
      ],
      "sourceIds": [
        "source.wh153.ref1",
        "source.wh153.ref3",
        "source.wh153.ref2",
        "source.wh153.ref4",
        "source.wh153.ref5",
        "source.wh153.ref6",
        "source.wh153.ref8",
        "source.wh153.ref7"
      ],
      "mediaId": "media.wh153.hero",
      "unlockLessonId": "lesson.holocaust.persecution-to-genocide",
      "recallPrompt": "Why were the papers found in 1950 in better shape than the ones dug up four years earlier?"
    }
  ],
  "media": [
    {
      "id": "media.wh153.hero",
      "locator": mediaLocator('media.wh153.hero'),
      "alt": "In a brick cellar, a man lowers a tied bundle of papers into a tin box while two youths sort documents at a wooden table.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Oneg Shabbat archive",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh153.ref1",
        "source.wh153.ref3"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/holocaust-persecution-to-genocide.md#image-lifecycle"
    }
  ]
};
