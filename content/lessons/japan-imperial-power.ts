import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh141Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.japan.imperial-power",
      "status": "draft",
      "legacyAliases": [],
      "title": "Japan Becomes an Imperial Power",
      "masthead": "1894–1910 CE",
      "place": "Korea, Japan and The Hague",
      "chronology": {
        "startYear": 1894,
        "endYear": 1910,
        "display": "1894–1910 CE",
        "approximate": false
      },
      "significance": "How could diplomats make decisions about Korea while Koreans were shut out?",
      "learningOutcome": "Japan used victories over rival empires to restrict Korea's diplomacy, then annexed the country. Korean officials challenged the agreements even as Japan closed off ways to resist.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh141.story1",
          "heading": "Outside the peace conference",
          "purpose": "Follow three envoys who found a way to reach readers abroad when the peace conference excluded them.",
          "modules": [
            {
              "id": "module.wh141.story1",
              "type": "prose",
              "body": "On June 30, 1907, anyone who picked up a copy of the Courrier in The Hague could read a protest from three men the peace conference had refused to admit. The newspaper printed every word.\n\nYi Sangseol, Yi Jun and Yi Wijong had come to the Netherlands as envoys, or messengers, for Korea’s Emperor Gojong. He wanted other countries to know how Japan had taken away Korea’s right to speak for itself. Why wasn’t the emperor’s word enough to get them in?",
              "claimIds": [
                "claim.wh141.story1"
              ],
              "sourceIds": [
                "source.wh141.ref2",
                "source.wh141.ref6",
                "source.wh141.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh141.story2",
          "heading": "A contest over Korea",
          "purpose": "Trace how fighting over influence in Korea expanded Japan’s empire.",
          "modules": [
            {
              "id": "module.wh141.story2",
              "type": "prose",
              "body": "Thirteen years earlier, in 1894, Korea’s government asked its neighbor Qing China for help putting down a peasant uprising. China sent soldiers. Japan sent troops across the sea to Korea too.\n\nThe rebels made peace with the Korean government. Japan’s troops stayed. They seized the royal palace in Seoul, and Japanese ships attacked China’s navy. Japan won the war that followed.\n\nIn 1895 China handed the island of Taiwan over to Japan. Korea still had its own government. Japan and Russia soon competed for influence in Korea and in Manchuria, the region just to its north.",
              "claimIds": [
                "claim.wh141.story2"
              ],
              "sourceIds": [
                "source.wh141.ref1",
                "source.wh141.ref2",
                "source.wh141.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh141.story3",
          "heading": "A bargain between other governments",
          "purpose": "Identify the promise Russia made after its defeat and whose voice was missing.",
          "modules": [
            {
              "id": "module.wh141.story3",
              "type": "prose",
              "body": "In 1904 Japan attacked Russia’s fleet at Port Arthur in southern Manchuria. Russia sent more warships all the way from the Baltic Sea in Europe, around Africa and across the Indian Ocean. Japan defeated that fleet too.\n\nIn September 1905, Japan and Russia signed a peace treaty at Portsmouth in the United States. Russia agreed that Japan’s interests in Korea came first. It promised to stand aside as Japan took steps to control Korea. No Korean representative had a seat at those talks.",
              "claimIds": [
                "claim.wh141.story3"
              ],
              "sourceIds": [
                "source.wh141.ref1",
                "source.wh141.ref2",
                "source.wh141.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh141.story4",
          "heading": "Who could speak for Korea",
          "purpose": "Explain why the agreement Gojong challenged also blocked his envoys at The Hague.",
          "modules": [
            {
              "id": "module.wh141.story4",
              "type": "prose",
              "body": "Two months later, Japan pressured Korean officials into accepting a separate agreement. It made Korea a [[protectorate]]. Gojong kept his throne, but Japan took charge of Korea’s dealings with other countries. Even a new agreement with a friendly country now had to go through Japan.\n\nGojong rejected the deal. In 1907 his envoys asked the Dutch foreign minister to let them explain how Japan had forced it on Korea. He refused because Japan now handled Korea’s foreign affairs. To challenge the loss of their country’s voice, the three men needed the very right they had come to win back.",
              "claimIds": [
                "claim.wh141.story4"
              ],
              "sourceIds": [
                "source.wh141.ref2",
                "source.wh141.ref5",
                "source.wh141.ref7"
              ]
            },
            {
              "id": "module.wh141.evidence",
              "type": "knowledge",
              "eyebrow": "Who could speak for Korea?",
              "title": "Who could speak for Korea?",
              "body": "A newspaper editor has drafted a headline, “Korea Chose Japan to Speak for It at Portsmouth.” Check it against four records. Who had a seat at both international meetings? Where does a Korean official’s name actually appear, and what can his signature prove?",
              "items": [
                {
                  "label": "Portsmouth · September 1905",
                  "detail": "The treaty names two negotiators for Russia and two for Japan. In Article II, Russia agrees to let Japan supervise Korea."
                },
                {
                  "label": "Seoul · November 1905",
                  "detail": "A second agreement lists Japan’s envoy and Korea’s foreign minister as signers. Japan later announced that both governments agreed the change was necessary."
                },
                {
                  "label": "The Hague · June 1907",
                  "detail": "The opening meeting’s list of governments includes Japan and Russia. Korea is missing."
                },
                {
                  "label": "The envoys’ appeal · June 1907",
                  "detail": "The Korean envoys told foreign delegates that Japan had used force and that the emperor had never agreed to the November deal."
                }
              ],
              "sourceIds": [
                "source.wh141.ref2",
                "source.wh141.ref4",
                "source.wh141.ref5",
                "source.wh141.ref7",
                "source.wh141.ref8",
                "source.wh141.ref9"
              ],
              "claimIds": [
                "claim.wh141.clue1",
                "claim.wh141.clue2",
                "claim.wh141.clue3",
                "claim.wh141.clue4",
                "claim.wh141.finding"
              ]
            },
            {
              "id": "module.wh141.finding",
              "type": "prose",
              "body": "A better headline would be “Russia Agrees to Stand Aside in Korea.” Japan and Russia had seats at both gatherings. Korea’s foreign minister signed the later deal in Seoul. His signature shows who signed, but the envoys’ account of force gives us good reason to question whether Korea had a free choice.",
              "sourceIds": [
                "source.wh141.ref2",
                "source.wh141.ref4",
                "source.wh141.ref5",
                "source.wh141.ref7",
                "source.wh141.ref8",
                "source.wh141.ref9"
              ],
              "claimIds": [
                "claim.wh141.clue1",
                "claim.wh141.clue2",
                "claim.wh141.clue3",
                "claim.wh141.clue4",
                "claim.wh141.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh141.story5",
          "heading": "Japan takes direct control",
          "purpose": "Distinguish the loss of diplomatic power in 1905 from annexation in 1910.",
          "modules": [
            {
              "id": "module.wh141.story5",
              "type": "prose",
              "body": "On July 8, Yi Wijong finally spoke to an international gathering in The Hague. He made his case in French to a roomful of reporters. The newspapers spread the envoys’ message abroad. How many readers changed their minds is harder to tell.\n\nThat same month, Japan forced Gojong off the throne and ordered Korea’s army to disband. Some soldiers joined Korean groups fighting Japanese rule.\n\nOn August 29, 1910, Japan announced it had annexed Korea, making the country a colony of the Japanese Empire. Even the chance to speak out at home shrank as Japanese military police banned political meetings.",
              "claimIds": [
                "claim.wh141.story5"
              ],
              "sourceIds": [
                "source.wh141.ref2",
                "source.wh141.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh141.think",
          "heading": "Your turn",
          "purpose": "Readers abroad could hear the emperor’s objections even though his envoys couldn’t speak inside.",
          "modules": [
            {
              "id": "module.wh141.think1",
              "type": "prompt",
              "promptId": "prompt.wh141.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh141.think2",
              "type": "prompt",
              "promptId": "prompt.wh141.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh141.word1",
          "label": "protectorate",
          "kind": "word",
          "primarySectionId": "section.wh141.story4",
          "definition": "In Korea’s case, Japan controlled its dealings with other countries while a Korean emperor remained on the throne.",
          "gloss": "country under outside control",
          "featured": true,
          "claimIds": [
            "claim.wh141.story4"
          ],
          "sourceIds": [
            "source.wh141.ref2",
            "source.wh141.ref5",
            "source.wh141.ref7"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh141.story1",
        "section.wh141.story2",
        "section.wh141.story3",
        "section.wh141.story4",
        "section.wh141.story5",
        "section.wh141.think"
      ],
      "claimIds": [
        "claim.wh141.story1",
        "claim.wh141.story2",
        "claim.wh141.story3",
        "claim.wh141.story4",
        "claim.wh141.story5",
        "claim.wh141.clue1",
        "claim.wh141.clue2",
        "claim.wh141.clue3",
        "claim.wh141.clue4",
        "claim.wh141.finding"
      ],
      "sourceIds": [
        "source.wh141.ref2",
        "source.wh141.ref6",
        "source.wh141.ref7",
        "source.wh141.ref1",
        "source.wh141.ref3",
        "source.wh141.ref4",
        "source.wh141.ref5",
        "source.wh141.ref8",
        "source.wh141.ref9"
      ],
      "mediaIds": [
        "media.wh141.hero"
      ],
      "promptIds": [
        "prompt.wh141.read",
        "prompt.wh141.apply"
      ],
      "heroMediaId": "media.wh141.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined moment outside the peace conference in The Hague, 1907. Korea’s three envoys took their appeal to the press."
    }
  ],
  "claims": [
    {
      "id": "claim.wh141.story1",
      "statement": "On June 30, 1907, the Courrier de la Conférence printed the appeal of the three Korean envoys in full.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh141.ref2",
        "source.wh141.ref6",
        "source.wh141.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh141.story2",
      "statement": "After defeating Qing China in 1895, Japan gained Taiwan under the Treaty of Shimonoseki.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh141.ref1",
        "source.wh141.ref2",
        "source.wh141.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh141.story3",
      "statement": "In Article II of the 1905 Treaty of Portsmouth, Russia promised to let Japan take measures it deemed necessary to supervise Korea.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh141.ref1",
        "source.wh141.ref2",
        "source.wh141.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh141.story4",
      "statement": "In 1907 the Dutch foreign minister cited Japan’s control of Korea’s foreign affairs in refusing Korean participation at The Hague.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh141.ref2",
        "source.wh141.ref5",
        "source.wh141.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh141.story5",
      "statement": "When Japan proclaimed the annexation of Korea on August 29, 1910, Japanese military police banned political meetings.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh141.ref2",
        "source.wh141.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh141.clue1",
      "statement": "Portsmouth · September 1905 — The treaty names two negotiators for Russia and two for Japan. In Article II, Russia agrees to let Japan supervise Korea.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh141.ref2",
        "source.wh141.ref4",
        "source.wh141.ref5",
        "source.wh141.ref7",
        "source.wh141.ref8",
        "source.wh141.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh141.clue2",
      "statement": "Seoul · November 1905 — A second agreement lists Japan’s envoy and Korea’s foreign minister as signers. Japan later announced that both governments agreed the change was necessary.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh141.ref2",
        "source.wh141.ref4",
        "source.wh141.ref5",
        "source.wh141.ref7",
        "source.wh141.ref8",
        "source.wh141.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh141.clue3",
      "statement": "The Hague · June 1907 — The opening meeting’s list of governments includes Japan and Russia. Korea is missing.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh141.ref2",
        "source.wh141.ref4",
        "source.wh141.ref5",
        "source.wh141.ref7",
        "source.wh141.ref8",
        "source.wh141.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh141.clue4",
      "statement": "The envoys’ appeal · June 1907 — The Korean envoys told foreign delegates that Japan had used force and that the emperor had never agreed to the November deal.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh141.ref2",
        "source.wh141.ref4",
        "source.wh141.ref5",
        "source.wh141.ref7",
        "source.wh141.ref8",
        "source.wh141.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh141.finding",
      "statement": "A better headline would be “Russia Agrees to Stand Aside in Korea.” Japan and Russia had seats at both gatherings. Korea’s foreign minister signed the later deal in Seoul. His signature shows who signed, but the envoys’ account of force gives us good reason to question whether Korea had a free choice.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh141.ref2",
        "source.wh141.ref4",
        "source.wh141.ref5",
        "source.wh141.ref7",
        "source.wh141.ref8",
        "source.wh141.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh141.ref1",
      "title": "The Treaty of Portsmouth and the Russo-Japanese War",
      "publisher": "US Department of State, Office of the Historian",
      "url": "https://history.state.gov/milestones/1899-1913/portsmouth-treaty",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. US Office of the Historian, paragraphs on Port Arthur, the Russian Baltic fleet’s voyage around Africa and India, and the negotiations in Portsmouth. These establish the war’s course and the two negotiating governments. See ref 4 for the precise promise.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh141.ref2",
      "title": "A History of Korea",
      "publisher": "National Institute of Korean History",
      "url": "https://contents.history.go.kr/resources/common/pdf/A%2520History%2520of%2520Korea_The%2520Understanding%2520Korea%2520Series.pdf#page=109",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. National Institute of Korean History, chapter 8, pp. 197–198 and 212–214, and chapter 9, p. 218. Qing and Japanese intervention in 1894, palace attack, forced protectorate agreement, named envoys, Gojong’s removal, military resistance, annexation and the August 1910 police ban.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh141.ref3",
      "title": "Taiwan at a Glance, 2021–22",
      "publisher": "Taiwan Ministry of Foreign Affairs",
      "url": "https://multilingual.mofa.gov.tw/web/web_UTF-8/MOFA/glance2021-2022/2021-2022%20Taiwan%20at%20a%20Glance%20%28English%29.pdf#page=11",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Taiwan Ministry of Foreign Affairs, History timeline, entry for 1895 on PDF page 11. The Qing government ceded Taiwan to Japan under the Treaty of Shimonoseki.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh141.ref4",
      "title": "Treaty of Peace Between Russia and Japan",
      "publisher": "Treaty of Peace Between Russia and Japan",
      "url": "https://history.state.gov/historicaldocuments/frus1905/d915",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Foreign Relations of the United States, 1905, document 915, preamble and Article II, pp. 824–825. Each government names two representatives. Russia recognizes Japan’s predominant interests in Korea and undertakes to stay out of its way."
    },
    {
      "id": "source.wh141.ref5",
      "title": "The Japanese Minister to the Secretary of State, November 23, 1905",
      "publisher": "The Japanese Minister to the Secretary of State, November 23, 1905",
      "url": "https://history.state.gov/historicaldocuments/frus1905/d597",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Foreign Relations of the United States, 1905, document 597, pp. 612–613. Enclosure 1, Articles I–II and signatures, gives Japan control over diplomacy and names the two officials. Enclosure 2, Japan’s November 22 declaration, asserts agreement by both governments."
    },
    {
      "id": "source.wh141.ref6",
      "title": "The Envoys’ Press Activities Outside the Conference",
      "publisher": "The Envoys’ Press Activities Outside the Conference",
      "url": "https://contents.history.go.kr/mobile/nh/view.do?levelId=nh_043_0020_0030_0030",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. National Institute of Korean History, New History of Korea, vol. 43, I.3.3, Korean text, notes 191–193 and summary of A Plea for Korea. The Courrier published the entire appeal on June 30. Yi Wijong addressed international journalists in French on July 8."
    },
    {
      "id": "source.wh141.ref7",
      "title": "Gojong’s Three Special Envoys",
      "publisher": "Gojong’s Three Special Envoys",
      "url": "https://contents.history.go.kr/mobile/nh/view.do?levelId=nh_043_0020_0030_0020",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. National Institute of Korean History, New History of Korea, vol. 43, I.3.2, Korean text, notes 182–185. The Dutch foreign minister cited Japan’s control of diplomacy. The appeal circulated to delegates disputed the emperor’s consent and alleged the use of force."
    },
    {
      "id": "source.wh141.ref8",
      "title": "The Proceedings of the Hague Peace Conferences, 1907, Volume I",
      "publisher": "The Proceedings of the Hague Peace Conferences, 1907, Volume I",
      "url": "https://tile.loc.gov/storage-services/service/ll/llmlp/Hague-Peace-Conference_1907-V-1/Hague-Peace-Conference_1907-V-1.pdf#page=63",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Library of Congress scan, opening meeting of June 15, 1907, list of participating powers, PDF page 63. Japan and Russia appear among the governments represented. Korea is absent."
    },
    {
      "id": "source.wh141.ref9",
      "title": "Convention between Japan and Korea, 1905",
      "publisher": "Convention between Japan and Korea, 1905",
      "url": "https://worldjpn.net/documents/texts/pw/19051117.T1E.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The World and Japan database, date and place above the preamble. The agreement was signed in Seoul on November 17, 1905."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh141.read",
      "lessonId": "lesson.japan.imperial-power",
      "kind": "supported-selection",
      "required": true,
      "question": "Why was it so hard for the Korean envoys to make their case at The Hague?",
      "hint": "Look again at “Who could speak for Korea”.",
      "explanation": "To take part officially, the envoys needed the very right to speak for Korea that Japan had taken.",
      "options": [
        {
          "label": "Russia still controlled the route from Korea to the Netherlands.",
          "feedback": "Look again at “Who could speak for Korea”. What power had the treaty given Japan?",
          "id": "option.wh141.choice2"
        },
        {
          "label": "Korea’s emperor refused to let them deliver his message.",
          "feedback": "Look again at “Who could speak for Korea”. What power had the treaty given Japan?",
          "id": "option.wh141.choice3"
        },
        {
          "label": "Japan had taken control of Korea’s dealings with other governments.",
          "feedback": "To take part officially, the envoys needed the very right to speak for Korea that Japan had taken.",
          "id": "option.wh141.choice1"
        }
      ],
      "bestOptionId": "option.wh141.choice1"
    },
    {
      "id": "prompt.wh141.apply",
      "lessonId": "lesson.japan.imperial-power",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a newspaper agrees to print the envoys’ protest. How could that help even if the conference keeps them out?",
      "hint": "Look again at “Outside the peace conference”. Who could learn about the protest without attending a meeting?",
      "explanation": "Readers abroad could hear the emperor’s objections even though his envoys couldn’t speak inside."
    }
  ],
  "cards": [
    {
      "id": "card.wh141.story",
      "title": "Korea’s three envoys at The Hague",
      "category": "people",
      "cardClass": "witness",
      "date": {
        "startYear": 1894,
        "endYear": 1910,
        "display": "1894–1910 CE",
        "approximate": false
      },
      "place": "Korea, Japan and The Hague",
      "significance": "The envoys found an international audience even after Japan took control of Korea’s diplomacy.",
      "revealTitle": "Korea’s three envoys at The Hague",
      "revealBody": "Yi Wijong addressed journalists at a separate gathering. The reporters could spread Korea’s objections around the world, but they had no power to admit the envoys to the official meetings.",
      "depictionLabel": "Reconstruction · Korea’s three envoys at The Hague",
      "facts": [
        "Gojong sent Yi Sangseol, Yi Jun and Yi Wijong to challenge the forced agreement of 1905.",
        "The Courrier printed their full appeal on June 30, 1907.",
        "Yi Wijong addressed journalists in French on July 8.",
        "Japan forced Gojong to leave the throne that same July, three years before annexation."
      ],
      "lessonIds": [
        "lesson.japan.imperial-power"
      ],
      "sourceIds": [
        "source.wh141.ref2",
        "source.wh141.ref6",
        "source.wh141.ref7",
        "source.wh141.ref1",
        "source.wh141.ref3",
        "source.wh141.ref4",
        "source.wh141.ref5",
        "source.wh141.ref8",
        "source.wh141.ref9"
      ],
      "mediaId": "media.wh141.hero",
      "unlockLessonId": "lesson.japan.imperial-power",
      "recallPrompt": "How could Yi Wijong give a speech in French in The Hague and still be missing from the conference record as a delegate?"
    }
  ],
  "media": [
    {
      "id": "media.wh141.hero",
      "locator": mediaLocator('media.wh141.hero'),
      "alt": "Two Korean envoys study a folded paper while a third looks toward men entering a brick hall through an arched doorway.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Korea’s three envoys at The Hague",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh141.ref2",
        "source.wh141.ref6",
        "source.wh141.ref7"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/japan-imperial-power.md#image-lifecycle"
    }
  ]
};
