import type { Claim, KnowledgeCard, Lesson, MediaAsset, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';

import { mediaLocator } from '../shared/media-locator';

const lessonId = 'lesson.mesoamerica.olmec-world';

const sources: Source[] = [
  {
    "id": "source.olmec.sl61",
    "title": "San Lorenzo Colossal Head 8 · Monument 61",
    "publisher": "Sergio Gonzalez · Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:San_Lorenzo_Colossal_Head_8.jpg",
    "accessedOn": "2026-12-24",
    "licenseOrUse": "Full frame, resize and compression only. CC BY-SA 2.0 https://creativecommons.org/licenses/by-sa/2.0/",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.olmec.assembly",
    "title": "La Venta Offering 4 · Museum reassembly",
    "publisher": "Jami Dwyer · Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:La_Venta_Offering_4_(Jami_Dwyer).jpg",
    "accessedOn": "2026-12-24",
    "licenseOrUse": "Full frame and cropped view of blades 4 and 3. CC BY-SA 2.0 https://creativecommons.org/licenses/by-sa/2.0/ Combined detail under CC BY-SA 3.0.",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.olmec.detail",
    "title": "La Venta Offering 4 · National Museum of Anthropology, Mexico City",
    "publisher": "Wolfgang Sauber · Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:La_Venta_Offering_4.jpg",
    "accessedOn": "2026-12-24",
    "licenseOrUse": "Cropped view of blades 4 and 3. CC BY-SA 3.0 https://creativecommons.org/licenses/by-sa/3.0/",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.olmec.lorenzo",
    "title": "San Lorenzo Tenochtitlan, Zona Arqueológica",
    "publisher": "INAH Lugares",
    "url": "https://datos.inah.gob.mx/taxonomy/term/1950",
    "accessedOn": "2026-12-24",
    "licenseOrUse": "Representative site coordinate only. No map imagery copied.",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.olmec.venta",
    "title": "La Venta coordinates",
    "publisher": "Latitude.to",
    "url": "https://latitude.to/articles-by-country/mx/mexico/10417/la-venta",
    "accessedOn": "2026-12-24",
    "licenseOrUse": "Reference point for the archaeological site, checked against INAH. No map imagery copied.",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.olmec.alta",
    "title": "Departamento de Alta Verapaz",
    "publisher": "GeoNames",
    "url": "https://www.geonames.org/3599773/departamento-de-alta-verapaz.html",
    "accessedOn": "2026-12-24",
    "licenseOrUse": "Regional orientation only. No map imagery copied.",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.olmec.motagua",
    "title": "Motagua Valley, Guatemala",
    "publisher": "Mindat · Hudson Institute of Mineralogy",
    "url": "https://www.mindat.org/loc-288180.html",
    "accessedOn": "2026-12-24",
    "licenseOrUse": "Regional orientation only. No map imagery copied.",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.olmec.earth",
    "title": "Natural Earth · 1:110m Land",
    "publisher": "Natural Earth",
    "url": "https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/",
    "accessedOn": "2026-12-24",
    "licenseOrUse": "Public domain. Coastline and land polygons in the main and inset maps. https://www.naturalearthdata.com/about/terms-of-use/",
    "reviewStatus": "reviewed"
  },
  {
    id: "source.olmec.doyle",
    title: "Olmec Art",
    publisher: "James Doyle · The Metropolitan Museum of Art",
    url: "https://www.metmuseum.org/essays/olmec-art",
    accessedOn: "2026-12-24",
    licenseOrUse: "Opening through La Venta jade, especially San Lorenzo heads and ceramics. Research and paraphrase only. No image rights asserted.",
    reviewStatus: "reviewed"
  },
  {
    id: "source.olmec.head",
    title: "Cabeza Colosal 8, San Lorenzo",
    publisher: "Ann Cyphers · Arqueología Mexicana E94",
    url: "https://arqueologiamexicana.mx/mexico-antiguo/cabeza-colosal-8-san-lorenzo",
    accessedOn: "2026-12-24",
    licenseOrUse: "Object SL61, caption and first paragraph, pp. 54–55. Research and paraphrase only. No image rights asserted.",
    reviewStatus: "reviewed"
  },
  {
    id: "source.olmec.home",
    title: "La Venta, Tabasco",
    publisher: "Rebecca B. González Lauck and Sisiyi Ruvalcaba Valdés · INAH",
    url: "https://www.difusion.inah.gob.mx/images/guias/52_la-venta.pdf",
    accessedOn: "2026-12-24",
    licenseOrUse: "Guide pp. 1–2, Breve reseña histórica, Acrópolis Stirling and Arquitectura. Research and paraphrase only. No image rights asserted.",
    reviewStatus: "reviewed"
  },
  {
    id: "source.olmec.field",
    title: "Journey’s End(?) The Travels of La Venta Offering 4",
    publisher: "Susan D. Gillespie · 2015",
    url: "https://people.clas.ufl.edu/sgillesp/files/gillespie_2015_journeys_end_la_venta_offering_4.pdf",
    accessedOn: "2026-12-24",
    licenseOrUse: "Figs. 3.2–3.4, deposit, floor layers and traces of earlier use. Research and paraphrase only. No image rights asserted.",
    reviewStatus: "reviewed"
  },
  {
    id: "source.olmec.art",
    title: "The Art of Assemblage at La Venta",
    publisher: "Claudia Brittenham · Art History 45, 2022",
    url: "https://academic.oup.com/arthistory/article/45/4/832/7275144",
    accessedOn: "2026-12-24",
    licenseOrUse: "Opening, plates 1–2, 5–7, discussion around notes 37–38. Research and paraphrase only. No image rights asserted.",
    reviewStatus: "reviewed"
  },
  {
    id: "source.olmec.rock",
    title: "Las rocas y minerales de la Ofrenda 4, La Venta, Tabasco",
    publisher: "Laura Filloy Nadal · Arqueología Mexicana E111",
    url: "https://arqueologiamexicana.mx/node/6587",
    accessedOn: "2026-12-24",
    licenseOrUse: "Mineral identifications and infrared comparison, online paragraphs 2–6. Research and paraphrase only. No image rights asserted.",
    reviewStatus: "reviewed"
  },
  {
    id: "source.olmec.crit",
    title: "A Review of La Venta, Tabasco and Its Relevance to the Olmec Problem",
    publisher: "William R. Coe and Robert Stuckenrath Jr. · KAS 31",
    url: "https://digicoll.lib.berkeley.edu/record/83614/files/kas031-002.pdf",
    accessedOn: "2026-12-24",
    licenseOrUse: "Possible single pit, pp. 27–28. Research and paraphrase only. No image rights asserted.",
    reviewStatus: "reviewed"
  },
  {
    id: "source.olmec.reply",
    title: "Commentary on W. R. Coe and Robert Stuckenrath’s Review",
    publisher: "Philip Drucker and Robert F. Heizer · KAS 33",
    url: "https://digicoll.lib.berkeley.edu/record/83635/files/kas033-005.pdf",
    accessedOn: "2026-12-24",
    licenseOrUse: "Response on the sand and drawings, pp. 61–62. Research and paraphrase only. No image rights asserted.",
    reviewStatus: "reviewed"
  },
  {
    id: "source.olmec.light",
    title: "Fourier-Transform Infrared Spectrometer",
    publisher: "Smithsonian National Museum of Natural History · Mineral Sciences",
    url: "https://naturalhistory.si.edu/research/mineral-sciences/research-support-facilities/instruments/fourier-transform-infrared-spectrometer",
    accessedOn: "2026-12-24",
    licenseOrUse: "Opening paragraph on light absorption in minerals. Research and paraphrase only. No image rights asserted.",
    reviewStatus: "reviewed"
  }
];

const claims: Claim[] = [
  {
    "id": "claim.olmec.orientation",
    "statement": "San Lorenzo lies west of La Venta in southern Mexico. The matching jade regions, Alta Verapaz and the Motagua valley in Guatemala, lie southeast of both.",
    "kind": "observation",
    "certainty": "high",
    "sourceIds": [
      "source.olmec.earth",
      "source.olmec.lorenzo",
      "source.olmec.venta",
      "source.olmec.alta",
      "source.olmec.motagua",
      "source.olmec.rock",
      "source.olmec.home",
      "source.olmec.doyle"
    ],
    "reviewStatus": "reviewed"
  },
  {
    id: "claim.olmec.centers",
    statement: "Olmec names communities along Mexico’s Gulf Coast. San Lorenzo was an early center around 1200 BCE. La Venta to its east was especially important about 900–400 BCE.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: ["source.olmec.doyle", "source.olmec.art", "source.olmec.home"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.olmec.figures",
    statement: "Excavators in 1955 noticed a pale oval. Below lay sixteen small figures in sand and a row of six upright axe-shaped stones. The tallest figure stood about 20 cm.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.olmec.art", "source.olmec.field", "source.olmec.rock"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.olmec.floor",
    statement: "Pale sand covered the group. Above lay layers of clay floor. The pit fill included broken floor pieces and the diggers reported disturbance just at the tops.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.olmec.field", "source.olmec.reply"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.olmec.visit",
    statement: "The position and shallow reach of the pit favor a return visit over a single hole for placing the group.",
    kind: "interpretation",
    certainty: "contested",
    sourceIds: ["source.olmec.crit", "source.olmec.reply", "source.olmec.field", "source.olmec.art"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.olmec.boulder",
    statement: "San Lorenzo imported heavy volcanic stone. Head 8 is 2.2 m tall, with a rough natural back, a furrowed brow and four hooks on the headband.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.olmec.head", "source.olmec.doyle"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.olmec.earth",
    statement: "At La Venta people used palm roofs, wooden posts, mud-coated reeds and packed earth floors. They also built with compacted clay and sand. A platform exceeded 300 m in length.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.olmec.home", "source.olmec.art"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.olmec.exchange",
    statement: "Pottery and styles from the Gulf Coast reached other communities. Potters elsewhere made their own versions. Shared designs alone cannot establish who ruled a place.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: ["source.olmec.doyle", "source.olmec.home"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.olmec.minerals",
    statement: "Five pale axe-shaped stones were jadeite. The deep green one was a different rock. Infrared tests matched two groups of jadeite to deposits in present-day Guatemala.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.olmec.rock"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.olmec.light",
    statement: "Infrared tests allow comparisons of how minerals respond to light.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.olmec.light"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.olmec.travel",
    statement: "Some jade probably reached La Venta from distant Guatemala. Large monuments and small offerings both depended on cooperation and movement of stone.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: ["source.olmec.rock", "source.olmec.doyle", "source.olmec.art"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.olmec.lines",
    statement: "Two upright stones preserve interrupted parts of a design. One bears holes along its edge. Some figures have damaged feet.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.olmec.art", "source.olmec.field"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.olmec.ornament",
    statement: "The pair was probably recut from one ornament that could hang on someone’s chest. The scene was likely an offering.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: ["source.olmec.art", "source.olmec.field", "source.olmec.doyle"],
    reviewStatus: "reviewed"
  }
];

const prompts: UnderstandingPrompt[] = [
  {
    id: "prompt.olmec.journey",
    lessonId,
    kind: "supported-selection",
    required: true,
    question: "How did scientists work out that the jade buried at La Venta probably came from Guatemala?",
    hint: "Go back to “Where the jade came from.” What could the scientists check that your eyes would miss?",
    bestOptionId: "option.olmec.light",
    options: [
      {
        id: "option.olmec.light",
        label: "They compared how jade from both places absorbed light.",
        feedback: "Yes, the buried jade matched jade from two places in Guatemala in the light test."
      },
      {
        id: "option.olmec.color",
        label: "They matched the greenest stone to a rock in Guatemala.",
        feedback: "Look at “Where the jade came from.” Which of the six stones turned out to be jade?"
      },
      {
        id: "option.olmec.design",
        label: "They matched the picture on two stones to one in Guatemala.",
        feedback: "Look at “An old picture on two stones.” What did the picture help people work out about those pieces?"
      }
    ],
    explanation: "The scientists tested the buried jade with infrared light. It took in the light the same way as jade from two parts of Guatemala."
  },
  {
    id: "prompt.olmec.keep",
    lessonId,
    kind: "concise-explanation",
    required: true,
    minimumResponseLength: 20,
    question: "Imagine the piece of jewelry was yours. Would you let someone cut it up for the buried gathering? Give one reason from the story in a sentence or two.",
    hint: "Look at “An old picture on two stones.” Try “I’d let them because ___.” or “I’d keep it whole because ___.”",
    explanation: "Either choice can work. A learner might want to save the picture that polishing would damage, or want a piece of their jewelry to become part of an offering that people might remember long afterward."
  }
];

const media: MediaAsset[] = [
  {
    "id": "media.olmec.hero",
    locator: mediaLocator('media.olmec.hero'),
    "alt": "A fingertip presses sand around the feet of a little stone figure.",
    "depictionMode": "evidence-based-reconstruction",
    "depictionLabel": "Setting a figure in place",
    "rightsLabel": "Chronos · AI-assisted reconstruction",
    "sourceIds": [
      "source.olmec.field",
      "source.olmec.art"
    ],
    "visualBriefRef": "docs/research/olmec-centers-and-mesoamerican-exchange.md#image-lifecycle",
    "reviewStatus": "approved"
  },
  {
    "id": "media.olmec.locator",
    locator: mediaLocator('media.olmec.locator'),
    "alt": "San Lorenzo lies west of La Venta along the Gulf of Mexico. The two areas with matching jade lie to the southeast in Guatemala. The inset places the sites in North America.",
    "depictionMode": "map",
    "depictionLabel": "Mexico and Guatemala today",
    "rightsLabel": "Chronos · Natural Earth public domain · regional locations from INAH and geographic records",
    "sourceIds": [
      "source.olmec.earth",
      "source.olmec.lorenzo",
      "source.olmec.venta",
      "source.olmec.alta",
      "source.olmec.motagua",
      "source.olmec.rock",
      "source.olmec.home",
      "source.olmec.doyle"
    ],
    "visualBriefRef": "docs/research/olmec-centers-and-mesoamerican-exchange.md#image-lifecycle",
    "reviewStatus": "approved"
  },
  {
    "id": "media.olmec.head",
    locator: mediaLocator('media.olmec.head'),
    "alt": "A huge stone face with a creased brow and four curved hooks carved into the band above it.",
    "depictionMode": "evidence",
    "depictionLabel": "San Lorenzo · Head 8",
    "rightsLabel": "Sergio Gonzalez · CC BY-SA 2.0 · resized and compressed",
    "sourceIds": [
      "source.olmec.sl61",
      "source.olmec.head"
    ],
    "visualBriefRef": "docs/research/olmec-centers-and-mesoamerican-exchange.md#image-lifecycle",
    "reviewStatus": "approved"
  },
  {
    "id": "media.olmec.group",
    locator: mediaLocator('media.olmec.group'),
    "alt": "Little stone figures face one another. Count six taller stones across the back. Five are pale. The one on the left is much darker.",
    "depictionMode": "evidence",
    "depictionLabel": "Offering 4 · Museum display",
    "rightsLabel": "Jami Dwyer · CC BY-SA 2.0 · resized and compressed",
    "sourceIds": [
      "source.olmec.assembly",
      "source.olmec.field",
      "source.olmec.rock",
      "source.olmec.art"
    ],
    "visualBriefRef": "docs/research/olmec-centers-and-mesoamerican-exchange.md#image-lifecycle",
    "reviewStatus": "approved"
  },
  {
    "id": "media.olmec.cuts",
    locator: mediaLocator('media.olmec.cuts'),
    "alt": "The first view shows two dark pits along the left edge of one stone. In the second view, thin scratched lines break off at the edges.",
    "depictionMode": "evidence",
    "depictionLabel": "Two views of the same pair of stones",
    "rightsLabel": "Crops by Chronos · Jami Dwyer (CC BY-SA 2.0) and Wolfgang Sauber (CC BY-SA 3.0) · comparison CC BY-SA 3.0",
    "sourceIds": [
      "source.olmec.assembly",
      "source.olmec.detail",
      "source.olmec.art",
      "source.olmec.field"
    ],
    "visualBriefRef": "docs/research/olmec-centers-and-mesoamerican-exchange.md#image-lifecycle",
    "reviewStatus": "approved"
  }
];

const card: KnowledgeCard = {
  "id": "card.olmec.offering-four",
  "title": "The Buried Gathering",
  "category": "artifact",
  "cardClass": "enigma",
  "date": {
    "startYear": -700,
    "endYear": -600,
    "display": "About 700–600 BCE",
    "approximate": true
  },
  "place": "La Venta, southern Mexico",
  "mediaId": "media.olmec.group",
  "depictionLabel": "Museum reassembly",
  "significance": "Someone buried precious stone from far away beneath a floor.",
  "revealTitle": "The Buried Gathering",
  "revealBody": "You followed jade from distant hills to a spot someone may have remembered even after it disappeared beneath a floor.",
  "facts": [
    "Sixteen stone figures stood in front of six upright stones.",
    "Five of those stones were jade, probably from Guatemala.",
    "Two pieces may once have belonged to a single ornament."
  ],
  "recallPrompt": "What might the little holes along one edge have held?",
  "sourceIds": [
    "source.olmec.field",
    "source.olmec.rock",
    "source.olmec.art",
    "source.olmec.reply",
    "source.olmec.crit",
    "source.olmec.assembly"
  ],
  lessonIds: [lessonId], unlockLessonId: lessonId,
};

const sections: Lesson['sections'] = [
  {
    id: "section.olmec.figures",
    heading: "The figures under the floor",
    purpose: "Follow the excavation from a patch in the floor to a possible earlier visit.",
    modules: [
      {
        id: "module.olmec.oval",
        type: "prose",
        body: "In 1955, archaeologists at [[La Venta]] in southern Mexico spotted a pale oval in a red clay floor. They dug down and found a crowd.\n\nSixteen little stone people stood facing one another in the sand. Even the tallest was only eight inches high. Behind them stood a row of six polished stones shaped like axe blades.\n\nSomeone had gone to a lot of trouble to set up this gathering. Then they’d buried it.",
        claimIds: ["claim.olmec.centers", "claim.olmec.figures"],
        sourceIds: ["source.olmec.doyle", "source.olmec.art", "source.olmec.home", "source.olmec.field", "source.olmec.rock"]
      },
      {
        "id": "module.olmec.locator",
        "type": "historical-map",
        "eyebrow": "North America",
        "title": "Two centers on the Gulf Coast",
        "body": "Find San Lorenzo and La Venta near the Gulf of Mexico. Look southeast for the two dotted ovals in Guatemala. They mark places where scientists found matching jade.",
        "periodLabel": "About 1200–400 BCE",
        "focusPlace": "San Lorenzo and La Venta",
        "modernContext": "The two centers were in southern Mexico, near the narrow end of North America. The small map shows that part of the continent.",
        "compactLabel": "Modern coastline · Dots mark the two centers",
        "coordinateNote": "The rectangle frames the area enlarged here. The dotted ovals mark broad areas around Alta Verapaz and the Motagua valley.",
        "uncertaintyNote": "We don’t know the exact place anyone picked up the jade or the route it took.",
        "mediaId": "media.olmec.locator",
        "accessibleSummary": "San Lorenzo lies west of La Venta along the Gulf of Mexico. The two areas with matching jade lie to the southeast in Guatemala. The inset places the sites in North America.",
        "depictionStatus": "illustrative-reconstruction",
        "claimIds": [
          "claim.olmec.orientation",
          "claim.olmec.centers",
          "claim.olmec.travel"
        ],
        "sourceIds": [
          "source.olmec.earth",
          "source.olmec.lorenzo",
          "source.olmec.venta",
          "source.olmec.alta",
          "source.olmec.motagua",
          "source.olmec.rock",
          "source.olmec.home",
          "source.olmec.doyle"
        ]
      },
      {
        id: "module.olmec.pit",
        type: "prose",
        body: "There was a surprise in the dirt above their heads. It held broken bits of the floor. Long before the archaeologists arrived, someone had dug a hole right over the figures and filled it in again.\n\nHad someone come back to see them? The people who dug in 1955 thought so. They said the old hole reached just far enough to uncover the tops of the little heads.\n\nWhy go to all that work to make something beautiful and then hide it under a floor?",
        claimIds: ["claim.olmec.floor", "claim.olmec.visit"],
        sourceIds: ["source.olmec.field", "source.olmec.reply", "source.olmec.crit", "source.olmec.art"]
      }
    ]
  },
  {
    id: "section.olmec.head",
    heading: "The giant heads of San Lorenzo",
    purpose: "Connect the scale of a carved face to the effort of moving its stone.",
    modules: [
      {
        id: "module.olmec.brow",
        type: "prose",
        body: "To see what people here were willing to do for a piece of stone, go back several hundred years before the little figures were buried.\n\nAround 1200 BCE, [[San Lorenzo]] was a busy center west of [[La Venta]], near the Gulf of Mexico. Today we call the people who built these two places the [[Olmec]].\n\nAt San Lorenzo, sculptors carved heads taller than most grown-ups. One is over seven feet tall. Its forehead wrinkles in a frown.\n\nNow walk around to the back. You’d see the rough bumps of the original boulder. The rock came from far away. Just getting that much stone to San Lorenzo took a whole team.",
        claimIds: ["claim.olmec.centers", "claim.olmec.boulder"],
        sourceIds: ["source.olmec.doyle", "source.olmec.art", "source.olmec.home", "source.olmec.head"]
      },
      {
        "id": "module.olmec.view-head",
        "type": "evidence",
        "mediaId": "media.olmec.head",
        "title": "A face taller than a person",
        "artifactLabel": "Head 8 · San Lorenzo",
        "body": "Start at the frown and look up. Can you find the four hooks carved into the band above it?",
        "scaleNote": "The head stands 2.2 meters tall. This photograph shows the front.",
        "layout": "side-by-side",
        "claimIds": [
          "claim.olmec.boulder"
        ],
        "sourceIds": [
          "source.olmec.sl61",
          "source.olmec.head",
          "source.olmec.doyle"
        ]
      },
      {
        id: "module.olmec.pots",
        type: "prose",
        body: "People at San Lorenzo sent things out, too. Pots made at San Lorenzo traveled to distant villages. Potters there made their own versions. If you saw a bowl like one from San Lorenzo in a village, it might be the idea for the bowl that traveled.",
        claimIds: ["claim.olmec.exchange"],
        sourceIds: ["source.olmec.doyle", "source.olmec.home"]
      }
    ]
  },
  {
    id: "section.olmec.city",
    heading: "Building La Venta",
    purpose: "Give the first visit a household and show the scale of work in the town center.",
    modules: [
      {
        id: "module.olmec.home",
        type: "prose",
        body: "From about 900 to 400 BCE, [[La Venta]] grew into one of the great gathering places along the Gulf Coast. Remember the hard floor above the little figures? To see how people could make a floor like that, start with a house.\n\nSet wooden posts in the ground. Make walls of reeds and coat them with mud. Lay palm leaves over the roof. For the floor, pack the earth down hard.\n\nNow imagine packing down enough clay and sand to raise a whole platform above the ground. Beside La Venta’s great open square, one platform stretched more than 300 meters from end to end. That’s roughly three football fields.\n\nThe sixteen little figures would fit on a small table. Yet some of the stone buried with them came from far beyond La Venta.",
        claimIds: ["claim.olmec.centers", "claim.olmec.earth", "claim.olmec.figures", "claim.olmec.travel"],
        sourceIds: ["source.olmec.doyle", "source.olmec.art", "source.olmec.home", "source.olmec.field", "source.olmec.rock"]
      }
    ]
  },
  {
    id: "section.olmec.jade",
    heading: "Where the jade came from",
    purpose: "Show how testing the six stones reveals distant ties that color can disguise.",
    modules: [
      {
        "id": "module.olmec.view-group",
        "type": "evidence",
        "mediaId": "media.olmec.group",
        "title": "Six stones behind the figures",
        "artifactLabel": "Offering 4 · La Venta",
        "body": "Find the row of tall stones at the back. Start with the dark one on the left and count across.",
        "scaleNote": "Museum staff set these pieces up again after the dig. Some of the small figures hide behind others.",
        "layout": "stacked",
        "claimIds": [
          "claim.olmec.figures",
          "claim.olmec.minerals"
        ],
        "sourceIds": [
          "source.olmec.assembly",
          "source.olmec.field",
          "source.olmec.rock",
          "source.olmec.art"
        ]
      },
      {
        id: "module.olmec.test",
        type: "prose",
        body: "Look at the six stones that stood behind the figures. Five are white with green streaks. One is a deep, rich green.\n\nWhich would you pick if you wanted [[jade]], the stone Olmec artists prized for carvings?\n\nWhen scientists tested them, the five pale stones turned out to be jade. The greenest one was a different kind of rock.\n\nThe scientists used a light our eyes can’t see, called infrared. They compared the way the buried jade took in, or absorbed, that light with the way jade from different places did. They got matches in two areas of what’s now Guatemala, far to the southeast.\n\nThe stone probably came to [[La Venta]] from there. Who carried it? We don’t know how many times it changed hands. But there’s a way to tell what someone did with two of the stones before they went underground.",
        claimIds: ["claim.olmec.figures", "claim.olmec.minerals", "claim.olmec.light", "claim.olmec.travel", "claim.olmec.centers"],
        sourceIds: ["source.olmec.art", "source.olmec.field", "source.olmec.rock", "source.olmec.light", "source.olmec.doyle", "source.olmec.home"]
      }
    ]
  },
  {
    id: "section.olmec.ornament",
    heading: "An old picture on two stones",
    purpose: "Follow the cuts and holes to the possible ornament and return to the question of burial.",
    modules: [
      {
        id: "module.olmec.cuts",
        type: "prose",
        body: "Two of those upright stones have parts of a picture scratched into them. Imagine fitting the two parts of the picture back together. The lines almost meet. Someone polished the edges so smooth that a little of the picture is gone.\n\nAlong one edge you can still see holes where a cord could have gone. The two pieces probably started out as one ornament that someone could wear on their chest.",
        claimIds: ["claim.olmec.lines", "claim.olmec.ornament"],
        sourceIds: ["source.olmec.art", "source.olmec.field", "source.olmec.doyle"]
      },
      {
        "id": "module.olmec.view-cuts",
        "type": "evidence",
        "mediaId": "media.olmec.cuts",
        "title": "The edge of an old ornament",
        "artifactLabel": "Two views of the same pair",
        "body": "In the first photo, follow the left edge of the stone on the left. Two dark hollows interrupt it. In the second photo, look for the fine lines that stop at the edges.",
        "scaleNote": "The holes may once have held a cord. The photographs show the stones as they are today.",
        "layout": "stacked",
        "claimIds": [
          "claim.olmec.lines",
          "claim.olmec.ornament"
        ],
        "sourceIds": [
          "source.olmec.assembly",
          "source.olmec.detail",
          "source.olmec.art",
          "source.olmec.field"
        ]
      },
      {
        id: "module.olmec.return",
        type: "prose",
        body: "If that’s right, a piece of jewelry got a second life under the floor at [[La Venta]]. It may have become part of an [[offering]], a gift left during a ceremony.\n\nSouthern Mexico and parts of Central America belong to a region historians call [[Mesoamerica]]. People here shared materials and ideas over great distances. Jade from distant hills could end up in a gift buried where almost nobody would ever see it.\n\nSome archaeologists think the hole in the floor was dug to put the figures there in the first place. Here’s why a return visit makes more sense. The sand around their bodies looked undisturbed. Whoever dug down seems to have stopped at their heads.\n\nIf that’s right, someone remembered exactly where to look.",
        claimIds: ["claim.olmec.visit", "claim.olmec.floor", "claim.olmec.figures", "claim.olmec.ornament", "claim.olmec.travel", "claim.olmec.centers", "claim.olmec.exchange", "claim.olmec.boulder"],
        sourceIds: ["source.olmec.crit", "source.olmec.reply", "source.olmec.field", "source.olmec.art", "source.olmec.rock", "source.olmec.doyle", "source.olmec.home", "source.olmec.head"]
      }
    ]
  },
  {
    id: "section.olmec.questions",
    heading: "The stones at La Venta",
    purpose: "Check the journey of the jade and invite a judgment about the cost of reuse.",
    modules: [
      {
        id: "module.olmec.journey",
        type: "prompt",
        promptId: "prompt.olmec.journey",
        claimIds: [],
        sourceIds: []
      },
      {
        id: "module.olmec.keep",
        type: "prompt",
        promptId: "prompt.olmec.keep",
        claimIds: [],
        sourceIds: []
      }
    ]
  }
];

const terms: Lesson['terms'] = [
  {
    id: "term.olmec.la-venta",
    label: "La Venta",
    kind: "place",
    primarySectionId: "section.olmec.figures",
    definition: "A town near the Gulf of Mexico where people built vast platforms of earth and buried a gathering of stone figures.",
    featured: true,
    gloss: "Olmec center where the little figures were buried",
    claimIds: ["claim.olmec.centers", "claim.olmec.figures", "claim.olmec.earth"],
    sourceIds: ["source.olmec.doyle", "source.olmec.art", "source.olmec.home", "source.olmec.field", "source.olmec.rock"]
  },
  {
    id: "term.olmec.olmec",
    label: "Olmec",
    kind: "people",
    primarySectionId: "section.olmec.head",
    definition: "A name we use for ancient communities along Mexico’s Gulf Coast who built towns and carved huge stone heads.",
    featured: true,
    gloss: "People who built San Lorenzo and La Venta",
    claimIds: ["claim.olmec.centers", "claim.olmec.boulder"],
    sourceIds: ["source.olmec.doyle", "source.olmec.art", "source.olmec.home", "source.olmec.head"]
  },
  {
    id: "term.olmec.san-lorenzo",
    label: "San Lorenzo",
    kind: "place",
    primarySectionId: "section.olmec.head",
    definition: "An early Olmec center west of La Venta. Workers brought huge blocks of volcanic rock here.",
    featured: true,
    gloss: "Home of enormous stone heads",
    claimIds: ["claim.olmec.centers", "claim.olmec.boulder"],
    sourceIds: ["source.olmec.doyle", "source.olmec.art", "source.olmec.home", "source.olmec.head"]
  },
  {
    id: "term.olmec.jade",
    label: "jade",
    kind: "word",
    primarySectionId: "section.olmec.jade",
    definition: "A stone prized for carvings. The jade in the row behind the figures is white with green streaks.",
    featured: true,
    gloss: "Prized stone that traveled to La Venta",
    claimIds: ["claim.olmec.minerals", "claim.olmec.travel"],
    sourceIds: ["source.olmec.rock", "source.olmec.doyle", "source.olmec.art"]
  },
  {
    id: "term.olmec.offering",
    label: "offering",
    kind: "word",
    primarySectionId: "section.olmec.ornament",
    definition: "A gift left during a ceremony. The buried gathering may have been one.",
    featured: false,
    claimIds: ["claim.olmec.ornament"],
    sourceIds: ["source.olmec.art", "source.olmec.field", "source.olmec.doyle"]
  },
  {
    id: "term.olmec.mesoamerica",
    label: "Mesoamerica",
    kind: "place",
    primarySectionId: "section.olmec.ornament",
    definition: "A region including southern Mexico and parts of Central America where people shared materials and ideas over long distances.",
    featured: true,
    gloss: "Region that includes southern Mexico and Guatemala",
    claimIds: ["claim.olmec.centers", "claim.olmec.exchange", "claim.olmec.travel"],
    sourceIds: ["source.olmec.doyle", "source.olmec.art", "source.olmec.home", "source.olmec.rock"]
  }
];

const lesson: Lesson = {
  id: lessonId, status: 'published', legacyAliases: [],
  title: 'Olmec Centers and Mesoamerican Exchange',
  masthead: 'About 3,200 to 2,400 years ago',
  place: 'Southern Mexico, along the Gulf of Mexico',
  chronology: { startYear: -1200, endYear: -400, display: 'About 1200–400 BCE', approximate: true },
  significance: 'A hole in a clay floor led straight to the heads of sixteen tiny stone people. Had someone come back to look for them?',
  orientationPlacement: 'after-opening',
  orientationMapModuleId: 'module.olmec.locator',
  heroMediaId: 'media.olmec.hero', heroLabel: 'Reconstruction',
  heroCaption: 'The figures stood in sand when archaeologists found them. The artist imagined how someone might have set one in place.',
  learningOutcome: 'You followed stone from distant hills to a tiny gathering under a floor at La Venta.',
  sections, terms, sectionIdsRequired: sections.map(section => section.id),
  claimIds: claims.map(claim => claim.id), sourceIds: sources.map(source => source.id),
  mediaIds: media.map(item => item.id), promptIds: prompts.map(prompt => prompt.id),
};

export const olmecContent: AuthoredContentModule = { sources, claims, lessons: [lesson], prompts, media: [...media, {
    id: 'media.olmec.san-lorenzo',
    locator: mediaLocator('media.olmec.san-lorenzo'),
    alt: 'A porter looks up at a colossal stone face as people carry baskets across a terrace overlooking a river.',
    depictionMode: 'evidence-based-reconstruction',
    depictionLabel: 'Above the river at San Lorenzo',
    rightsLabel: 'Chronos · Adapted from Sergio Gonzalez, CC BY-SA 2.0',
    sourceIds: ['source.olmec.head', 'source.olmec.doyle', 'source.olmec.lorenzo', 'source.olmec.sl61'],
    reviewStatus: 'approved',
    visualBriefRef: 'docs/research/olmec-centers-and-mesoamerican-exchange.md#image-lifecycle'
  }], cards: [card] };
