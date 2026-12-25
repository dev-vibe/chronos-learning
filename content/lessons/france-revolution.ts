import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh119Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.france.revolution",
      "status": "draft",
      "legacyAliases": [],
      "title": "The French Revolution",
      "masthead": "1789–1799 CE",
      "place": "Versailles and Paris in France",
      "chronology": {
        "startYear": 1789,
        "endYear": 1799,
        "display": "1789–1799 CE",
        "approximate": false
      },
      "significance": "How did a king's money problem become a fight over who spoke for France?",
      "learningOutcome": "Debt forced the king to call together representatives. The struggle over who could make law brought ordinary people into politics and eventually toppled the monarchy.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh119.story1",
          "heading": "A meeting on a tennis court",
          "purpose": "Meet the astronomer who read the oath and the deputy who objected.",
          "modules": [
            {
              "id": "module.wh119.story1",
              "type": "prose",
              "body": "Jean-Sylvain Bailly had worked out the path of Halley’s comet. On June 20, 1789, the astronomer led a meeting that raised a different question. Could a roomful of men speak for France if one of them openly disagreed?\n\nThat morning at Versailles, near Paris, soldiers guarded the locked doors of the deputies’ meeting hall. The deputies squeezed into a nearby indoor tennis court. There Bailly read out a promise to keep meeting until France had a [[constitution]], a set of rules for who could govern and how.\n\nOne man objected.",
              "claimIds": [
                "claim.wh119.story1"
              ],
              "sourceIds": [
                "source.wh119.ref1",
                "source.wh119.ref3",
                "source.wh119.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh119.story2",
          "heading": "Three groups come to Versailles",
          "purpose": "Work out how the two smallest estates could outvote the largest.",
          "modules": [
            {
              "id": "module.wh119.story2",
              "type": "prose",
              "body": "Six weeks earlier, King Louis XVI had opened a meeting called the Estates General. France had borrowed heavily to pay for wars. Now lenders wanted their money back, and the king needed help raising taxes.\n\nThe deputies were representatives of three groups, or estates. The clergy formed the first and nobles the second. Both enjoyed tax breaks. The Third Estate included more than nine out of ten people in France.\n\nWhat if each estate got one vote? The clergy and nobles together could defeat the Third Estate two votes to one, deciding taxes for millions.",
              "claimIds": [
                "claim.wh119.story2"
              ],
              "sourceIds": [
                "source.wh119.ref2",
                "source.wh119.ref5"
              ]
            },
            {
              "id": "module.wh119.evidence",
              "type": "knowledge",
              "eyebrow": "When could the deputies go home?",
              "title": "When could the deputies go home?",
              "body": "Imagine that a new tax covers every coin the king needs by June 21. Could the deputies go home for good and still keep their promise? Find the words that decide the case.",
              "items": [
                {
                  "label": "May 5 · The king’s meeting",
                  "detail": "At the opening of the Estates General, finance minister Jacques Necker said new taxes could cover the gap between what the government collected and what it spent."
                },
                {
                  "label": "June 20 · The oath",
                  "detail": "The deputies promised to meet wherever necessary until they had firmly established a constitution for the kingdom."
                }
              ],
              "sourceIds": [
                "source.wh119.ref1",
                "source.wh119.ref5",
                "source.wh119.ref6"
              ],
              "claimIds": [
                "claim.wh119.clue1",
                "claim.wh119.clue2",
                "claim.wh119.finding"
              ]
            },
            {
              "id": "module.wh119.finding",
              "type": "prose",
              "body": "They still had work to do. The tax would have closed the gap Necker described. But the word “until” tied the end of their meetings to a different task. The deputies had taken it upon themselves to settle the rules for governing France, even if the king could pay his bills.",
              "sourceIds": [
                "source.wh119.ref1",
                "source.wh119.ref5",
                "source.wh119.ref6"
              ],
              "claimIds": [
                "claim.wh119.clue1",
                "claim.wh119.clue2",
                "claim.wh119.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh119.story3",
          "heading": "Who spoke for France",
          "purpose": "Connect the deputies’ claim to represent the nation with how they treated a lone objection.",
          "modules": [
            {
              "id": "module.wh119.story3",
              "type": "prose",
              "body": "The Third Estate wanted to count votes by deputy. When talks stalled, they took a bigger step. On June 17, joined by a few priests, they declared themselves the National Assembly. They claimed to speak for the whole nation.\n\nThree days later, on the tennis court, the Assembly faced a challenge from one of its own. Joseph Martin-Dauch, a Third Estate deputy, opposed the oath. Others protested angrily. Bailly asked them to respect his choice. Martin-Dauch signed the record of the meeting as an opponent.",
              "claimIds": [
                "claim.wh119.story3"
              ],
              "sourceIds": [
                "source.wh119.ref1",
                "source.wh119.ref2",
                "source.wh119.ref3",
                "source.wh119.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh119.story4",
          "heading": "The fight in the streets",
          "purpose": "Trace how people outside the Assembly shaped its decisions.",
          "modules": [
            {
              "id": "module.wh119.story4",
              "type": "prose",
              "body": "In July, royal troops gathered near Paris. Fearing the king would use them against the Assembly, Parisians searched for ammunition. On July 14 a crowd stormed the Bastille, a fortress that held ammunition. Louis sent his troops away.\n\nIn the countryside, peasants raided the homes of lords and forced some to give up old rights over them. Under pressure to stop the unrest, deputies voted in August to end special privileges and declared that people were born free and equal in rights.",
              "claimIds": [
                "claim.wh119.story4"
              ],
              "sourceIds": [
                "source.wh119.ref2",
                "source.wh119.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh119.story5",
          "heading": "The fall of the king",
          "purpose": "Explain how France kept a king under a constitution before becoming a republic.",
          "modules": [
            {
              "id": "module.wh119.story5",
              "type": "prose",
              "body": "Bailly wanted a king who had to obey a constitution. In 1791 he got his wish. Louis kept his throne while elected deputies voted on laws.\n\nBut Louis had already tried to flee in disguise. Could people trust him? In 1792, as France fought a war, an invading army threatened to destroy Paris if anyone hurt the royal family. Armed crowds in Paris stormed the palace. In September a new assembly called the National Convention abolished the monarchy. France became a republic.\n\nRevolutionaries executed Louis in January 1793. During the Terror of 1793 and 1794, they executed thousands of suspected enemies, including the man who had read the oath aloud.",
              "claimIds": [
                "claim.wh119.story5"
              ],
              "sourceIds": [
                "source.wh119.ref2",
                "source.wh119.ref4",
                "source.wh119.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh119.think",
          "heading": "Your turn",
          "purpose": "The oath demanded rules for government. They could have kept a king under those rules, yet France became a republic.",
          "modules": [
            {
              "id": "module.wh119.think1",
              "type": "prompt",
              "promptId": "prompt.wh119.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh119.think2",
              "type": "prompt",
              "promptId": "prompt.wh119.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh119.word1",
          "label": "constitution",
          "kind": "word",
          "primarySectionId": "section.wh119.story1",
          "definition": "A set of rules about who can govern, what powers they have and what limits they must respect.",
          "gloss": "basic rules of government",
          "featured": true,
          "claimIds": [
            "claim.wh119.story1"
          ],
          "sourceIds": [
            "source.wh119.ref1",
            "source.wh119.ref3",
            "source.wh119.ref4"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh119.story1",
        "section.wh119.story2",
        "section.wh119.story3",
        "section.wh119.story4",
        "section.wh119.story5",
        "section.wh119.think"
      ],
      "claimIds": [
        "claim.wh119.story1",
        "claim.wh119.story2",
        "claim.wh119.story3",
        "claim.wh119.story4",
        "claim.wh119.story5",
        "claim.wh119.clue1",
        "claim.wh119.clue2",
        "claim.wh119.finding"
      ],
      "sourceIds": [
        "source.wh119.ref1",
        "source.wh119.ref3",
        "source.wh119.ref4",
        "source.wh119.ref2",
        "source.wh119.ref5",
        "source.wh119.ref6",
        "source.wh119.ref7",
        "source.wh119.ref8"
      ],
      "mediaIds": [
        "media.wh119.hero"
      ],
      "promptIds": [
        "prompt.wh119.read",
        "prompt.wh119.apply"
      ],
      "heroMediaId": "media.wh119.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view of deputies taking the Tennis Court Oath at Versailles on June 20, 1789."
    }
  ],
  "claims": [
    {
      "id": "claim.wh119.story1",
      "statement": "On June 20, 1789, Jean-Sylvain Bailly read the Tennis Court Oath to deputies gathered at Versailles.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref1",
        "source.wh119.ref3",
        "source.wh119.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh119.story2",
      "statement": "Under voting by estate, the clergy and nobles together could outvote the Third Estate two to one.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref2",
        "source.wh119.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh119.story3",
      "statement": "Joseph Martin-Dauch, a deputy of the Third Estate, signed the June 20 meeting record as an opponent of the oath.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref1",
        "source.wh119.ref2",
        "source.wh119.ref3",
        "source.wh119.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh119.story4",
      "statement": "Peasant attacks on landlords’ estates helped push the Assembly to challenge feudal privileges in August 1789.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref2",
        "source.wh119.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh119.story5",
      "statement": "France’s 1791 constitution kept Louis XVI on the throne, and the National Convention abolished the monarchy in September 1792.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref2",
        "source.wh119.ref4",
        "source.wh119.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh119.clue1",
      "statement": "May 5 · The king’s meeting — At the opening of the Estates General, finance minister Jacques Necker said new taxes could cover the gap between what the government collected and what it spent.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref1",
        "source.wh119.ref5",
        "source.wh119.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh119.clue2",
      "statement": "June 20 · The oath — The deputies promised to meet wherever necessary until they had firmly established a constitution for the kingdom.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref1",
        "source.wh119.ref5",
        "source.wh119.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh119.finding",
      "statement": "They still had work to do. The tax would have closed the gap Necker described. But the word “until” tied the end of their meetings to a different task. The deputies had taken it upon themselves to settle the rules for governing France, even if the king could pay his bills.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref1",
        "source.wh119.ref5",
        "source.wh119.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh119.ref1",
      "title": "Jeu de Paume Oath, 1789 | Château de Versailles",
      "publisher": "Château de Versailles",
      "url": "https://en.chateauversailles.fr/discover/history/key-dates/jeu-paume-oath-1789",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The Oath of the Real Tennis Room gives the June 17 and June 20 sequence, the guards, the change of venue and the condition in the oath.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh119.ref2",
      "title": "French Revolution",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/French_Revolution/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Causes and Rise of the Third Estate cover wartime debts, exemptions, population, voting, July unrest and August measures. A People’s Monarchy, Birth of a Republic and Reign of Terror cover the flight, war, palace attack and executions.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh119.ref3",
      "title": "Joseph Martin-Dauch | Assemblée nationale",
      "publisher": "Assemblée nationale",
      "url": "https://www2.assemblee-nationale.fr/sycomore/fiche?num_dept=12172",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Robert and Cougny’s biographical entry records the deputy’s election, lone objection, the reaction, Bailly’s intervention and the signature as an opponent in the minutes."
    },
    {
      "id": "source.wh119.ref4",
      "title": "Jean-Sylvain Bailly | Assemblée nationale",
      "publisher": "Assemblée nationale",
      "url": "https://www.assemblee-nationale.fr/13/evenements/images/patrimoine-2010/kakemonos/bailly.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Heritage Days profile, page 1, covers Bailly’s astronomy, Paris seat, reading of the oath, Assembly presidency, mayoralty, constitutional monarchism and execution during the Terror."
    },
    {
      "id": "source.wh119.ref5",
      "title": "Summoning of the Estates General, 1789 | Château de Versailles",
      "publisher": "Château de Versailles",
      "url": "https://en.chateauversailles.fr/discover/history/key-dates/summoning-estates-general-1789",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening section and the account of May 5 explain the three estates’ taxing powers and Necker’s proposal to cover the deficit with taxes."
    },
    {
      "id": "source.wh119.ref6",
      "title": "Le Serment du jeu de Paume | Assemblée nationale",
      "publisher": "Assemblée nationale",
      "url": "https://www2.assemblee-nationale.fr/14/evenements/2016/33emes-journees-europeennes-du-patrimoine/les-actes-fondateurs-de-la-democratie/le-serment-du-jeu-de-paume",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The first two paragraphs trace the Third Estate and part of the clergy forming the Assembly and give the pledge to reconvene wherever necessary."
    },
    {
      "id": "source.wh119.ref7",
      "title": "The Declaration of the Rights of Man and of the Citizen | Élysée",
      "publisher": "Élysée",
      "url": "https://www.elysee.fr/en/french-presidency/the-declaration-of-the-rights-of-man-and-of-the-citizen",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The introduction dates the vote to August 1789. Article 1 states the principle of equal rights at birth."
    },
    {
      "id": "source.wh119.ref8",
      "title": "220ème anniversaire de la République | Assemblée nationale",
      "publisher": "Assemblée nationale",
      "url": "https://www.assemblee-nationale.fr/14/evenements/220-ans-republique.asp",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The account of the constitutional monarchy and September 1792 distinguishes the king’s continued role under a legislature from abolition of royalty and the Convention’s declaration of a republic."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh119.read",
      "lessonId": "lesson.france.revolution",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did a dispute over taxes become a fight about who spoke for France?",
      "hint": "Look again at “Three groups come to Versailles”.",
      "explanation": "If each estate had a vote, nobles and clergy together could beat the much larger Third Estate.",
      "options": [
        {
          "label": "The three estates each spoke for the same number of people.",
          "feedback": "Look again at “Three groups come to Versailles”. How many votes could the clergy and nobles cast together?",
          "id": "option.wh119.choice3"
        },
        {
          "label": "The way votes were counted could let two small groups decide for millions.",
          "feedback": "If each estate had a vote, nobles and clergy together could beat the much larger Third Estate.",
          "id": "option.wh119.choice1"
        },
        {
          "label": "The king let only the largest estate vote on taxes.",
          "feedback": "Look again at “Three groups come to Versailles”. How many votes could the clergy and nobles cast together?",
          "id": "option.wh119.choice2"
        }
      ],
      "bestOptionId": "option.wh119.choice1"
    },
    {
      "id": "prompt.wh119.apply",
      "lessonId": "lesson.france.revolution",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A visitor leaves France after the tennis court oath. Why might the news from France in 1792 surprise him? Use the story to explain in one or two sentences.",
      "hint": "Look again at “The fall of the king”. The deputies had promised to…",
      "explanation": "The oath demanded rules for government. They could have kept a king under those rules, yet France became a republic."
    }
  ],
  "cards": [
    {
      "id": "card.wh119.story",
      "title": "Jean-Sylvain Bailly",
      "category": "person",
      "cardClass": "witness",
      "date": {
        "startYear": 1789,
        "endYear": 1799,
        "display": "1789–1799 CE",
        "approximate": false
      },
      "place": "Versailles and Paris in France",
      "significance": "Bailly helped the Assembly claim a voice for the nation while defending one deputy’s right to object.",
      "revealTitle": "Jean-Sylvain Bailly",
      "revealBody": "Bailly asked the majority to let Joseph Martin-Dauch’s objection stand. Martin-Dauch signed the meeting record as an opponent. Even a list of signatures can hide a disagreement if you only count the names.",
      "depictionLabel": "Reconstruction · Jean-Sylvain Bailly",
      "facts": [
        "Bailly studied the orbit of Halley’s comet.",
        "He represented the Third Estate of Paris.",
        "He was the National Assembly’s first president.",
        "He served as mayor of Paris from 1789 to 1791."
      ],
      "lessonIds": [
        "lesson.france.revolution"
      ],
      "sourceIds": [
        "source.wh119.ref1",
        "source.wh119.ref3",
        "source.wh119.ref4",
        "source.wh119.ref2",
        "source.wh119.ref5",
        "source.wh119.ref6",
        "source.wh119.ref7",
        "source.wh119.ref8"
      ],
      "mediaId": "media.wh119.hero",
      "unlockLessonId": "lesson.france.revolution",
      "recallPrompt": "How could you tell from the signatures that one man on the tennis court disagreed with Bailly?"
    }
  ],
  "media": [
    {
      "id": "media.wh119.hero",
      "locator": mediaLocator('media.wh119.hero'),
      "alt": "Light from high windows falls on a deputy reading a sheet of paper. Men crowd around him with hands raised while one stands with folded arms.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Jean-Sylvain Bailly",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh119.ref1",
        "source.wh119.ref3",
        "source.wh119.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/france-revolution.md#image-lifecycle"
    }
  ]
};
