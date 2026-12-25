import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh134Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.science.evolution-germs-and-modern-medicine",
      "status": "draft",
      "legacyAliases": [],
      "title": "Evolution, Germs, and Modern Medicine",
      "masthead": "c. 1850–1914 CE",
      "place": "Britain, Germany and the United States",
      "chronology": {
        "startYear": 1850,
        "endYear": 1914,
        "display": "c. 1850–1914 CE",
        "approximate": true
      },
      "significance": "What counts as proof when the change takes thousands of years, or when the cause is too small to see?",
      "learningOutcome": "Evolution explains changes in populations over generations. Germ theory links particular microbes to disease. Each depended on evidence suited to a different question.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh134.story1",
          "heading": "Birds that hardly look related",
          "purpose": "Look for a family resemblance in two very different birds.",
          "modules": [
            {
              "id": "module.wh134.story1",
              "type": "prose",
              "body": "A pigeon’s tail usually has 12 or 14 feathers. Charles Darwin described fantails with as many as 40. Some held their tails so high that the feathers touched the backs of their heads.\n\nIn England, Darwin kept pigeons and joined two London pigeon clubs. He knew how little a fantail resembled an English carrier with its long beak. Yet in 1859 he argued that both breeds could trace their family trees back to the same wild bird, the rock pigeon.",
              "claimIds": [
                "claim.wh134.story1"
              ],
              "sourceIds": [
                "source.wh134.ref1",
                "source.wh134.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh134.story2",
          "heading": "Small differences add up",
          "purpose": "Explain how a keeper’s eye for small differences could transform a breed.",
          "modules": [
            {
              "id": "module.wh134.story2",
              "type": "prose",
              "body": "Even among fantails, the number of tail feathers varied. Imagine a keeper hoping to win a prize for the fullest fan. Which birds would the keeper choose as parents?\n\nIf young birds inherited a few extra feathers, the keeper could pick the fullest tails again. Over many generations, tiny differences could add up to a spectacular fan. That explained how breeds could grow apart. But how could Darwin recognize a shared ancestor? One clue appeared on the wings of a grandchild.",
              "claimIds": [
                "claim.wh134.story2"
              ],
              "sourceIds": [
                "source.wh134.ref1",
                "source.wh134.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh134.story3",
          "heading": "Change without a breeder",
          "purpose": "Follow the fate of an inherited difference in a wild population.",
          "modules": [
            {
              "id": "module.wh134.story3",
              "type": "prose",
              "body": "Now take the keeper out of the story. Imagine two wild birds on an island, each facing a seed with a hard shell. One hatched with a stronger beak. It cracks the shell quickly while the other bird is still struggling.\n\nThat head start might let the first bird feed more chicks. If the chicks inherit strong beaks, those beaks could become more common over generations. Darwin called this process [[natural selection]]. The advantage depends on what there is to eat.",
              "claimIds": [
                "claim.wh134.story3"
              ],
              "sourceIds": [
                "source.wh134.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh134.story4",
          "heading": "Finding the cause of tuberculosis",
          "purpose": "Distinguish the discovery of a disease’s cause from the search for a cure.",
          "modules": [
            {
              "id": "module.wh134.story4",
              "type": "prose",
              "body": "A family facing tuberculosis had two urgent questions. What made someone ill? What would help them recover?\n\nIn Berlin, Germany, in 1882, Robert Koch announced an answer to the first question. He had found the same tiny bacterium in every case of tuberculosis he studied. His discovery supported germ theory, the idea that particular microbes can cause particular diseases.\n\nIn 1890 Koch announced a possible remedy called tuberculin. Hopes soared, then fell when it failed to cure patients. In 1907, Emily Bissell sold Christmas seals for a penny each in the US state of Delaware to raise money for a home where people with tuberculosis received care.",
              "claimIds": [
                "claim.wh134.story4"
              ],
              "sourceIds": [
                "source.wh134.ref2",
                "source.wh134.ref4"
              ]
            },
            {
              "id": "module.wh134.evidence",
              "type": "knowledge",
              "eyebrow": "The blue grandchild and the failed remedy",
              "title": "The blue grandchild and the failed remedy",
              "body": "Match each clue to one of three questions. Where did the pigeons come from? What caused tuberculosis? What could help doctors detect infection? Then decide whether any clue belongs under a fourth heading, “A cure.”",
              "items": [
                {
                  "label": "The 1890 remedy",
                  "detail": "Tuberculin later proved useful in a skin test, even though it had failed to heal patients."
                },
                {
                  "label": "The unexpected feathers",
                  "detail": "The young of white fantails and black pigeons called barbs had speckled brown and black feathers. One grandchild was blue with two black bars on each wing and a white patch above its tail. Darwin recognized the pattern of a wild rock pigeon."
                },
                {
                  "label": "The same germ",
                  "detail": "Koch reported the same bacterium across the cases of tuberculosis he examined in 1882."
                }
              ],
              "sourceIds": [
                "source.wh134.ref2",
                "source.wh134.ref5"
              ],
              "claimIds": [
                "claim.wh134.clue1",
                "claim.wh134.clue2",
                "claim.wh134.clue3",
                "claim.wh134.finding"
              ]
            },
            {
              "id": "module.wh134.finding",
              "type": "prose",
              "body": "Put tuberculin under detection. The blue grandchild belongs under ancestry because several markings of a wild ancestor reappeared together. Koch’s repeated finding helped him identify the cause. Leave “A cure” empty. That claim needs evidence that a treatment actually helped sick people recover.",
              "sourceIds": [
                "source.wh134.ref2",
                "source.wh134.ref5"
              ],
              "claimIds": [
                "claim.wh134.clue1",
                "claim.wh134.clue2",
                "claim.wh134.clue3",
                "claim.wh134.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh134.story5",
          "heading": "Claims about human families",
          "purpose": "Recognize a misuse of inheritance claims and its human cost.",
          "modules": [
            {
              "id": "module.wh134.story5",
              "type": "prose",
              "body": "In that same year, Indiana passed a law that forced some people in state institutions to have operations that would prevent them from ever having children.\n\nBehind the law was a false idea called eugenics. Its supporters claimed they could improve humanity by deciding who could have children. Some even treated poverty as an inherited trait. Yet parents and children can share the same shortage of money and the same barriers to schooling. A family resemblance alone cannot tell us why it exists. No inherited trait measures a person’s worth.",
              "claimIds": [
                "claim.wh134.story5"
              ],
              "sourceIds": [
                "source.wh134.ref3",
                "source.wh134.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh134.think",
          "heading": "Your turn",
          "purpose": "If every bird can open the seeds, a powerful beak may no longer help a bird feed more chicks.",
          "modules": [
            {
              "id": "module.wh134.think1",
              "type": "prompt",
              "promptId": "prompt.wh134.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh134.think2",
              "type": "prompt",
              "promptId": "prompt.wh134.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh134.word1",
          "label": "natural selection",
          "kind": "word",
          "primarySectionId": "section.wh134.story3",
          "definition": "A process in which inherited traits can spread as individuals with those traits leave more offspring.",
          "gloss": "inherited differences affecting survival or reproduction",
          "featured": true,
          "claimIds": [
            "claim.wh134.story3"
          ],
          "sourceIds": [
            "source.wh134.ref5"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh134.story1",
        "section.wh134.story2",
        "section.wh134.story3",
        "section.wh134.story4",
        "section.wh134.story5",
        "section.wh134.think"
      ],
      "claimIds": [
        "claim.wh134.story1",
        "claim.wh134.story2",
        "claim.wh134.story3",
        "claim.wh134.story4",
        "claim.wh134.story5",
        "claim.wh134.clue1",
        "claim.wh134.clue2",
        "claim.wh134.clue3",
        "claim.wh134.finding"
      ],
      "sourceIds": [
        "source.wh134.ref1",
        "source.wh134.ref5",
        "source.wh134.ref2",
        "source.wh134.ref4",
        "source.wh134.ref3",
        "source.wh134.ref6"
      ],
      "mediaIds": [
        "media.wh134.hero"
      ],
      "promptIds": [
        "prompt.wh134.read",
        "prompt.wh134.apply"
      ],
      "heroMediaId": "media.wh134.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "A fantail and an English carrier share a ledge in an imagined pigeon loft in Victorian England."
    }
  ],
  "claims": [
    {
      "id": "claim.wh134.story1",
      "statement": "Charles Darwin argued in 1859 that domestic pigeon breeds shared a wild ancestor, the rock pigeon.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref1",
        "source.wh134.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh134.story2",
      "statement": "Darwin observed that the number of tail feathers varied even among fantails.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref1",
        "source.wh134.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh134.story3",
      "statement": "Darwin proposed that inherited variations could spread when they helped individuals survive and leave more offspring.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh134.story4",
      "statement": "Robert Koch announced the cause of tuberculosis in Berlin in 1882, but his proposed remedy of 1890 failed as a treatment.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref2",
        "source.wh134.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh134.story5",
      "statement": "In 1907 Indiana passed a eugenics law that required the forced sterilization of certain people in state custody.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref3",
        "source.wh134.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh134.clue1",
      "statement": "The 1890 remedy — Tuberculin later proved useful in a skin test, even though it had failed to heal patients.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref2",
        "source.wh134.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh134.clue2",
      "statement": "The unexpected feathers — The young of white fantails and black pigeons called barbs had speckled brown and black feathers. One grandchild was blue with two black bars on each wing and a white patch above its tail. Darwin recognized the pattern of a wild rock pigeon.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref2",
        "source.wh134.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh134.clue3",
      "statement": "The same germ — Koch reported the same bacterium across the cases of tuberculosis he examined in 1882.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref2",
        "source.wh134.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh134.finding",
      "statement": "Put tuberculin under detection. The blue grandchild belongs under ancestry because several markings of a wild ancestor reappeared together. Koch’s repeated finding helped him identify the cause. Leave “A cure” empty. That claim needs evidence that a treatment actually helped sick people recover.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref2",
        "source.wh134.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh134.ref1",
      "title": "On the origin of species by means of natural selection, or, The preservation of favoured races in the struggle for life",
      "publisher": "Darwin Online",
      "url": "https://darwin-online.org.uk/converted/pdf/1860_Origin_F379.pdf#page=33",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Original ledger edition, chapter I, domestic pigeons and rock-pigeon ancestry. The PDF was inaccessible during review. The corresponding passages were checked directly in the 1859 first edition, ref 5.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh134.ref2",
      "title": "Historical Perspectives Centennial: Koch's Discovery of the Tubercle Bacillus",
      "publisher": "CDC historical archive",
      "url": "https://www.cdc.gov/mmwr/preview/mmwrhtml/00000222.htm",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. CDC historical review, opening three paragraphs and paragraph on diagnosis. The March 1882 Berlin announcement, recurring bacterium, failure of the 1890 treatment and later diagnostic use of tuberculin, including skin testing in 1907–08.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh134.ref3",
      "title": "Eugenics and Scientific Racism",
      "publisher": "National Human Genome Research Institute",
      "url": "https://www.genome.gov/about-genomics/fact-sheets/Eugenics-and-Scientific-Racism",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. NHGRI, “The Big Picture” and “What are eugenics and scientific racism?” document false claims about simple inheritance of complex qualities and coercive efforts to control reproduction.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh134.ref4",
      "title": "Pulmonary Tuberculosis – Virtual Museum",
      "publisher": "AARC Virtual Museum",
      "url": "https://museum.aarc.org/galleries/pulmonary-tuberculosis/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. AARC Virtual Museum, Christmas Seals entry describing the 1908 seal. Emily Bissell sold penny seals in 1907 for the Brandywine tuberculosis sanatorium in Delaware.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh134.ref5",
      "title": "Charles Darwin, On the Origin of Species (1859, first edition)",
      "publisher": "Charles Darwin, On the Origin of Species (1859, first edition)",
      "url": "https://darwin-online.org.uk/converted/published/1859_Origin_F373/1859_Origin_F373.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Darwin Online, chapter I, pp. 20–22, 25–27 and 29–32. London clubs, feather counts, the carrier, the blue grandchild of white fantails and black barbs, shared ancestry and cumulative selection. Chapter IV, pp. 80–81, describes natural selection through differences in survival and reproduction."
    },
    {
      "id": "source.wh134.ref6",
      "title": "1907 Indiana Eugenics Law",
      "publisher": "1907 Indiana Eugenics Law",
      "url": "https://www.in.gov/history/state-historical-markers/find-a-marker/1907-indiana-eugenics-law/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Indiana Historical Bureau, marker side one and annotated notes 1–3 on the belief that poverty was inherited and the March 1907 compulsory sterilization law for certain people in state custody."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh134.read",
      "lessonId": "lesson.science.evolution-germs-and-modern-medicine",
      "kind": "supported-selection",
      "required": true,
      "question": "How could stronger beaks become common without anyone choosing which birds breed?",
      "hint": "Look again at “Change without a breeder”.",
      "explanation": "If a helpful beak shape runs in families, birds with it can leave more young that share it.",
      "options": [
        {
          "label": "Birds that crack seeds more easily could leave more chicks like them.",
          "feedback": "If a helpful beak shape runs in families, birds with it can leave more young that share it.",
          "id": "option.wh134.choice1"
        },
        {
          "label": "Every bird could pass on a beak made stronger by practice.",
          "feedback": "Look again at “Change without a breeder”. Compare two birds faced with the same hard shells.",
          "id": "option.wh134.choice2"
        },
        {
          "label": "Pigeon keepers could bring hard seeds to every wild nest.",
          "feedback": "Look again at “Change without a breeder”. Compare two birds faced with the same hard shells.",
          "id": "option.wh134.choice3"
        }
      ],
      "bestOptionId": "option.wh134.choice1"
    },
    {
      "id": "prompt.wh134.apply",
      "lessonId": "lesson.science.evolution-germs-and-modern-medicine",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a storm leaves only soft seeds on an island. Why might a powerful beak stop giving birds an advantage?",
      "hint": "Look again at “Change without a breeder”. Think about what made the old seeds hard to eat.",
      "explanation": "If every bird can open the seeds, a powerful beak may no longer help a bird feed more chicks."
    }
  ],
  "cards": [
    {
      "id": "card.wh134.story",
      "title": "A clue to common ancestry",
      "category": "idea",
      "cardClass": "foundation",
      "date": {
        "startYear": 1850,
        "endYear": 1914,
        "display": "c. 1850–1914 CE",
        "approximate": true
      },
      "place": "Britain, Germany and the United States",
      "significance": "Several markings reappeared together in one bird, giving Darwin a clue to the shared ancestry of very different breeds.",
      "revealTitle": "A clue to common ancestry",
      "revealBody": "Darwin recognized a whole pattern. The young pigeon matched a wild rock pigeon down to the white edges on its outer tail feathers. Inheritance could connect birds even when their parents looked quite different.",
      "depictionLabel": "Reconstruction · A clue to common ancestry",
      "facts": [
        "Darwin joined two pigeon clubs in London.",
        "The grandparents were white fantails and black pigeons called barbs.",
        "Their immediate offspring had patches of brown and black.",
        "One blue grandchild had paired wing bars and a white patch above its tail."
      ],
      "lessonIds": [
        "lesson.science.evolution-germs-and-modern-medicine"
      ],
      "sourceIds": [
        "source.wh134.ref1",
        "source.wh134.ref5",
        "source.wh134.ref2",
        "source.wh134.ref4",
        "source.wh134.ref3",
        "source.wh134.ref6"
      ],
      "mediaId": "media.wh134.hero",
      "unlockLessonId": "lesson.science.evolution-germs-and-modern-medicine",
      "recallPrompt": "Why did two black stripes on a blue wing tell Darwin more than the blue color alone?"
    }
  ],
  "media": [
    {
      "id": "media.wh134.hero",
      "locator": mediaLocator('media.wh134.hero'),
      "alt": "A white pigeon raises a broad fan of feathers beside a long-beaked gray pigeon with two dark wing bars on a sunlit wooden ledge.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "A clue to common ancestry",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh134.ref1",
        "source.wh134.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/science-evolution-germs-and-modern-medicine.md#image-lifecycle"
    }
  ]
};
