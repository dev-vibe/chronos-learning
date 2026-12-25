import type { AuthoredContentModule } from '../assemble';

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
          "purpose": "One pigeon spread its tail like a fan.",
          "modules": [
            {
              "id": "module.wh134.story1",
              "type": "prose",
              "body": "One pigeon spread its tail like a fan. Another had a remarkable beak. Charles Darwin thought some breeds looked so different that a visitor finding them in the wild might give them different species names. Yet he argued in 1859 that they all came from the same wild bird, the rock pigeon.",
              "claimIds": [
                "claim.wh134.story1"
              ],
              "sourceIds": [
                "source.wh134.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh134.story2",
          "heading": "Small differences add up",
          "purpose": "Pigeon keepers had been choosing which birds would have young.",
          "modules": [
            {
              "id": "module.wh134.story2",
              "type": "prose",
              "body": "Pigeon keepers had been choosing which birds would have young. If chicks inherited a fuller tail from their parents, a keeper could choose the fullest tails again in the next generation. Repeat that choice for years and the difference could become enormous. Darwin compared what breeders told him with what he saw when he crossed breeds himself.",
              "claimIds": [
                "claim.wh134.story2"
              ],
              "sourceIds": [
                "source.wh134.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh134.story3",
          "heading": "Change without a breeder",
          "purpose": "In the wild, no keeper has to make the choice.",
          "modules": [
            {
              "id": "module.wh134.story3",
              "type": "prose",
              "body": "In the wild, no keeper has to make the choice. Imagine birds living where the easiest seeds to find have hard shells. Birds with stronger beaks might feed more easily and leave more chicks. If the chicks inherit those beaks, strong beaks could become more common. Darwin called this process [[natural selection]].",
              "claimIds": [
                "claim.wh134.story3"
              ],
              "sourceIds": [
                "source.wh134.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh134.story4",
          "heading": "Finding the cause of tuberculosis",
          "purpose": "Darwin could see differences between birds with his own eyes.",
          "modules": [
            {
              "id": "module.wh134.story4",
              "type": "prose",
              "body": "Darwin could see differences between birds with his own eyes. A doctor looking for the cause of a disease might need a microscope to spot the difference between healthy and sick tissue. In 1882 Robert Koch announced that a particular bacterium caused tuberculosis, a deadly disease. His later attempt to cure it failed. People were still raising money to care for patients in 1907, when a woman in Delaware sold Christmas seals for a penny each.",
              "claimIds": [
                "claim.wh134.story4"
              ],
              "sourceIds": [
                "source.wh134.ref2",
                "source.wh134.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh134.story5",
          "heading": "Claims about human families",
          "purpose": "Some people claimed they could improve humanity by deciding who should have children.",
          "modules": [
            {
              "id": "module.wh134.story5",
              "type": "prose",
              "body": "Some people claimed they could improve humanity by deciding who should have children. They called this idea eugenics. They treated complicated human qualities as if parents handed them down as simply as a pigeon’s tail shape. They ignored the effects of schooling, living conditions and opportunity. A theory about inherited change gave nobody a scientific way to rank the worth of a person.",
              "claimIds": [
                "claim.wh134.story5"
              ],
              "sourceIds": [
                "source.wh134.ref3"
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
            "source.wh134.ref1"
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
        "claim.wh134.story5"
      ],
      "sourceIds": [
        "source.wh134.ref1",
        "source.wh134.ref2",
        "source.wh134.ref3",
        "source.wh134.ref4"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh134.read",
        "prompt.wh134.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh134.story1",
      "statement": "One pigeon spread its tail like a fan.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh134.story2",
      "statement": "Pigeon keepers had been choosing which birds would have young.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh134.story3",
      "statement": "In the wild, no keeper has to make the choice.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh134.story4",
      "statement": "Darwin could see differences between birds with his own eyes.",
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
      "statement": "Some people claimed they could improve humanity by deciding who should have children.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh134.ref3"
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
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Origin of Species, chapter I, domestic pigeons and rock-pigeon passage. Darwin's case for common ancestry. Domestic selection is an analogy.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh134.ref2",
      "title": "Historical Perspectives Centennial: Koch's Discovery of the Tubercle Bacillus",
      "publisher": "CDC historical archive",
      "url": "https://www.cdc.gov/mmwr/preview/mmwrhtml/00000222.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Centennial account, March 1882 announcement and tuberculin outcome. Disease attribution and unsuccessful treatment, historical overview only.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh134.ref3",
      "title": "Eugenics and Scientific Racism",
      "publisher": "National Human Genome Research Institute",
      "url": "https://www.genome.gov/about-genomics/fact-sheets/Eugenics-and-Scientific-Racism",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Eugenics and Scientific Racism, definition and inheritance claims. Why simple claims about complex human traits were unsound.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh134.ref4",
      "title": "Pulmonary Tuberculosis – Virtual Museum",
      "publisher": "AARC Virtual Museum",
      "url": "https://museum.aarc.org/galleries/pulmonary-tuberculosis/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Christmas Seals, 1907. Delaware fundraising campaign.",
      "reviewStatus": "review-required"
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
  ]
};
