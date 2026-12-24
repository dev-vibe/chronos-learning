import type { Claim, KnowledgeCard, Lesson, LessonModule, MediaAsset, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';

import { mediaLocator } from '../shared/media-locator';

const lessonId = 'lesson.alphabets.mediterranean-transmission';

const sources: Source[] = [
  {
    id: "source.alpha.script",
    title: "Classifying and Comparing Early Writing Systems",
    publisher: "Amalia E. Gnanadesikan · Cambridge Handbook of Historical Orthography",
    url: "https://api.pageplace.de/preview/DT0400.9781108802475_A49234867/preview-9781108802475_A49234867.pdf#page=70",
    licenseOrUse: "pp. 44–45. Phoenician spelling, the first sign and the Greek use of vowels. Research only. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed",
  },
  {
    id: "source.alpha.compare",
    title: "Comparative Perspectives on the Study of Script Transfer, and the Origin of the Runic Script",
    publisher: "Corinna Salomon · Historical linguistics study",
    url: "https://lexlep.univie.ac.at/images/5/53/Salomon_2021b.pdf#page=26",
    licenseOrUse: "pp. 167–169. A possible explanation for the sound change in the first letter. Research only. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed",
  },
  {
    id: "source.alpha.sound",
    title: "Klallam Grammar, ʔ, h",
    publisher: "Montler et al. · Klallam Grammar",
    url: "https://scalar.usc.edu/works/klallam-grammar/--h",
    licenseOrUse: "Opening passage on glottal stops. English pronunciation as a modern comparison. Research only. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed",
  },
  {
    id: "source.alpha.contact",
    title: "Between scripts and languages. Inscribed intricacies from geometric and archaic Greek contexts",
    publisher: "Giorgos Bourogiannis · Cambridge research repository",
    url: "https://api.repository.cam.ac.uk/server/api/core/bitstreams/8f15416f-0e94-4e5f-a75c-a31103f90a12/content#page=163",
    licenseOrUse: "Chapter 9, pp. 152–156. Letter sequences, contact and the disputed bowl reading. Research only. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed",
  },
  {
    id: "source.alpha.coast",
    title: "Phoenicia and the Bible",
    publisher: "Ira Spar · The Metropolitan Museum of Art",
    url: "https://www.metmuseum.org/exhibitions/listings/2014/assyria-to-iberia/blog/posts/phoenicia-and-the-bible",
    licenseOrUse: "Opening two paragraphs. Coastal cities, murex dye, grain and oil. Research only. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed",
  },
  {
    id: "source.alpha.bowl",
    title: "Greeks and Phoenicians at the Mediterranean Crossroads",
    publisher: "Maria Kyrimi · Archaeological Museum of Thessaloniki",
    url: "https://www.amth.gr/sites/amth.gr/files/attachments/publications/ellines_kai_foinikes_sta_stayrodromia_tis_mesogeioy_low_.pdf#page=183",
    licenseOrUse: "Object 137, Herakleion Χ 4346. Rim detail and proposed ownership. Research only. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed",
  },
  {
    id: "source.alpha.jug",
    title: "Attic trefoil oinochoe with inscription",
    publisher: "Hellenic Ministry of Culture · National Archaeological Museum, Athens",
    url: "https://olympicgames.culture.gov.gr/en/epathla/4_EAM_A192.html",
    licenseOrUse: "Object A 192, Dipylon. Findspot, period and verse. Opening fragment freely rendered. Research only. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed",
  },
  {
    id: "source.alpha.reading",
    title: "Dipylon Vase Inscription",
    publisher: "Panagiotis Filos · Brill Encyclopedia of Ancient Greek Language and Linguistics",
    url: "https://davidgoldstein.netlify.app/publication/2014-eagll-diphthongs/2014-eagll-diphthongs.pdf#page=4",
    licenseOrUse: "p. 499, right column. Scratching after firing, sideways alpha and vowel transcription. Research only. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed",
  },
  {
    id: "source.alpha.drawing",
    title: "The Philologist’s Homer",
    publisher: "Barry Powell · Blackwell",
    url: "https://www.blackwellpublishing.com/content/BPL_Images/Content_store/Sample_Chapter/0631233857/Powell_C01.pdf#page=32",
    licenseOrUse: "p. 32, fig. 2 and transcription. Check the repeated alpha and uncertain continuation. Research only. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed",
  },
];

const claims: Claim[] = [
  {
    id: "claim.alpha.jug",
    statement: "A clay jug found in Athens dates to about 740–730 BCE. Someone scratched a line of Greek verse into its shoulder after firing, writing from right to left.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.alpha.jug", "source.alpha.reading", "source.alpha.drawing"],
    reviewStatus: "reviewed",
  },
  {
    id: "claim.alpha.verse",
    statement: "The readable verse praises the most graceful dancer. The remaining signs are difficult to interpret.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.alpha.jug", "source.alpha.reading", "source.alpha.drawing"],
    reviewStatus: "reviewed",
  },
  {
    id: "claim.alpha.prize",
    statement: "The jug itself may have been a prize.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: ["source.alpha.reading", "source.alpha.jug", "source.alpha.drawing"],
    reviewStatus: "reviewed",
  },
  {
    id: "claim.alpha.coast",
    statement: "Phoenician ports including Tyre lay along the eastern Mediterranean around modern Lebanon. Seafaring traders linked communities whose crafts included making purple dye from sea snails. Coastal cities imported grain and oil.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: ["source.alpha.coast", "source.alpha.contact"],
    reviewStatus: "reviewed",
  },
  {
    id: "claim.alpha.bowl",
    statement: "A bronze bowl from a grave at Knossos on Crete has Phoenician writing below the rim between two decorated bands. The script was present on Crete by about 900 BCE.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.alpha.bowl", "source.alpha.contact"],
    reviewStatus: "reviewed",
  },
  {
    id: "claim.alpha.owner",
    statement: "The words probably named the owner of the bowl.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: ["source.alpha.bowl", "source.alpha.contact"],
    reviewStatus: "reviewed",
  },
  {
    id: "claim.alpha.borrowing",
    statement: "Greek speakers adapted writing from the Phoenician tradition. Letter shapes, names and order match across the two alphabets. Contact offered opportunities to learn. The first teacher and port are unknown.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: ["source.alpha.contact", "source.alpha.compare", "source.alpha.script"],
    reviewStatus: "reviewed",
  },
  {
    id: "claim.alpha.aleph",
    statement: "Phoenician writers wrote consonants and normally left vowels unmarked. The first letter, aleph, stood for the first sound in its name, a glottal stop like the catch in English uh-oh.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: ["source.alpha.script", "source.alpha.sound", "source.alpha.compare"],
    reviewStatus: "reviewed",
  },
  {
    id: "claim.alpha.alpha",
    statement: "Greek speakers had no need to distinguish words by that catch. The corresponding first letter, alpha, represented the following vowel /a/. Writers also used other borrowed signs for vowels.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: ["source.alpha.script", "source.alpha.compare"],
    reviewStatus: "reviewed",
  },
  {
    id: "claim.alpha.hearing",
    statement: "A Greek listener may have heard the vowel as the first significant sound of the name and assigned it to the letter.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: ["source.alpha.compare", "source.alpha.script"],
    reviewStatus: "reviewed",
  },
  {
    id: "claim.alpha.word",
    statement: "The jug’s word for most gracefully, conventionally rendered atalōtata, has four sidelong alphas. In reading order they come first, third, seventh and ninth.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.alpha.drawing", "source.alpha.reading", "source.alpha.jug"],
    reviewStatus: "reviewed",
  },
];

const prompts: UnderstandingPrompt[] = [
  {
    lessonId,
    id: "prompt.alpha.sound",
    kind: "supported-selection",
    required: true,
    question: "Sound out the last part of atalōtata, the word on the jug. What sound comes right after the last t?",
    bestOptionId: "option.alpha.vowel",
    hint: "Read “The word on the jug” again. Try saying the word one part at a time.",
    options: [
      {
        id: "option.alpha.catch",
        label: "The little catch in the middle of “uh-oh”.",
        feedback: "Reread “The first Phoenician letter”. Which alphabet used a letter for that catch?",
      },
      {
        id: "option.alpha.whole",
        label: "The whole name of the letter, “alpha”.",
        feedback: "In “The word on the jug”, try saying the first part aloud. How much of the letter’s name do you hear?",
      },
      {
        id: "option.alpha.vowel",
        label: "The vowel you make when you say “ah”.",
        feedback: "Each alpha in that word tells you to say “ah”.",
      },
    ],
    explanation: "Greek writers used alpha for a vowel. You can hear it at the start of a-ta-lō-ta-ta and three more times before the word ends.",
  },
  {
    lessonId,
    id: "prompt.alpha.label",
    kind: "concise-explanation",
    required: true,
    minimumResponseLength: 20,
    question: "Imagine you’re writing a museum label for the jug. Would you call alpha borrowed, new, or a little of both? Give one reason from the story in a sentence or two.",
    hint: "Look back at “From aleph to alpha”. Compare the letter names and the sounds they stood for. Try “I’d call it ___ because ___.”",
    explanation: "Accept either choice or a case for both. Alpha inherited its place at the start of the alphabet and a name like aleph. Greek writers gave it a new sound, the vowel in the word praising the dancer.",
  },
];

const reviewed = { accessedOn: '2026-12-24', reviewStatus: 'reviewed' } as const;
const mapSources = ['source.alpha.earth','source.alpha.athens','source.alpha.tyre','source.alpha.coast','source.alpha.bowl','source.alpha.jug'];
const jugSources = ['source.alpha.jug-photo','source.alpha.jug','source.alpha.reading'];
const detailSources = ['source.alpha.angle','source.alpha.side','source.alpha.drawing','source.alpha.reading','source.alpha.jug'];
sources.push(
  { ...reviewed, id: 'source.alpha.earth', title: 'Land polygons, 1:50m and 1:110m', publisher: 'Natural Earth · v5.1.2',
    url: 'https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson', licenseOrUse: 'Public domain. Contemporary coastlines cropped to the eastern Mediterranean and a wider context inset.' },
  { ...reviewed, id: 'source.alpha.athens', title: 'Acropolis, Athens · maps', publisher: 'UNESCO World Heritage Centre',
    url: 'https://whc.unesco.org/en/list/404/maps/', licenseOrUse: 'Coordinates used to locate the city at regional scale. No UNESCO map reproduced.' },
  { ...reviewed, id: 'source.alpha.tyre', title: 'Tyre, Lebanon', publisher: 'GeoNames',
    url: 'https://www.geonames.org/267008/tyre.html', licenseOrUse: 'City coordinates rounded to two decimals. GeoNames, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.' },
  { ...reviewed, id: 'source.alpha.jug-photo', title: 'NAMA Dipylon Oinochoe', publisher: 'Dorieo · Wikimedia Commons',
    url: 'https://commons.wikimedia.org/wiki/File:NAMA_Dipylon_Oinochoe.JPG', licenseOrUse: 'Author release into the public domain. Commons crop by Ptyx, further cropped and compressed here.' },
  { ...reviewed, id: 'source.alpha.angle', title: 'Dipylon Inscription', publisher: 'Durutomo · Wikimedia Commons',
    url: 'https://commons.wikimedia.org/wiki/File:Dipylon_Inscription.JPG', licenseOrUse: 'Top view in the pair. Cropped, paired and compressed under CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/.' },
  { ...reviewed, id: 'source.alpha.side', title: 'Dipylon Oinochoe', publisher: 'Durutomo · Wikimedia Commons',
    url: 'https://commons.wikimedia.org/wiki/File:Dipylon_Oinochoe.JPG', licenseOrUse: 'Bottom view in the pair. Author release into the public domain. Cropped, paired and compressed. Combined plate CC BY-SA 4.0.' },
);
const credit = { visualBriefRef: 'docs/research/alphabets-across-the-mediterranean.md#image-lifecycle', reviewStatus: 'approved' } as const;
const jugLabel = 'Dipylon jug · museum photograph';
const media: MediaAsset[] = [
  { ...credit, id: 'media.alpha.hero', locator: mediaLocator('media.alpha.hero'),
    alt: 'Dancers move together at an outdoor gathering in ancient Greece.',
    depictionMode: 'evidence-based-reconstruction', depictionLabel: 'Imagined dance in ancient Greece',
    rightsLabel: 'Chronos · AI-generated historical reconstruction', sourceIds: ['source.alpha.jug', 'source.alpha.reading'] },
  { ...credit, id: 'media.alpha.locator', locator: mediaLocator('media.alpha.locator'),
    alt: 'The Mediterranean lies between Africa and Europe. Athens is north of the island of Crete. Tyre lies far to its east on the coast of Asia.',
    depictionMode: 'map', depictionLabel: 'Modern coastline', sourceIds: mapSources,
    rightsLabel: 'Chronos · Natural Earth public domain · Tyre location from GeoNames, CC BY 4.0' },
  { ...credit, id: 'media.alpha.jug', locator: mediaLocator('media.alpha.jug'),
    alt: 'A tall, narrow neck rises from a round clay jug. Pale scratch marks run along the dark band above the stripes.',
    depictionMode: 'evidence', depictionLabel: jugLabel, sourceIds: jugSources, rightsLabel: 'Dorieo · public domain · cropped' },
  { ...credit, id: 'media.alpha.word', locator: mediaLocator('media.alpha.word'),
    alt: 'Two close views of the same curving shoulder. Some letters look like sideways A’s. Ancient scratches are mixed with cracks and worn patches.',
    depictionMode: 'evidence', depictionLabel: 'Dipylon jug · two views of the writing', sourceIds: detailSources,
    rightsLabel: 'Durutomo · cropped and paired · CC BY-SA 4.0' },
];
const locator: LessonModule = {
  id: 'module.alpha.locator', type: 'historical-map', mediaId: 'media.alpha.locator',
  eyebrow: 'Across the Mediterranean', title: 'A jug in Athens, a bowl on Crete',
  body: 'Start at Tyre, on the coast of Asia. Look west across the sea for the long island of Crete. Athens is north of the island.',
  periodLabel: 'About 1100–600 BCE', focusPlace: 'Tyre, Crete and Athens',
  modernContext: 'The Mediterranean separates southern Europe from northern Africa. Tyre is in Lebanon. Crete and Athens are in Greece.',
  accessibleSummary: 'Crete lies west of the Phoenician coast and south of Athens. A bowl found on Crete bears Phoenician writing. The jug found in Athens bears Greek writing.',
  compactLabel: 'Modern coastline', coordinateNote: 'The dots mark cities. The box shows the area enlarged on the map.',
  uncertaintyNote: 'We don’t know where Greek speakers first learned the letters.',
  depictionStatus: 'illustrative-reconstruction', claimIds: ['claim.alpha.jug','claim.alpha.bowl','claim.alpha.coast','claim.alpha.borrowing'], sourceIds: mapSources,
};
const jug: LessonModule = {
  id: 'module.alpha.vessel', type: 'evidence', mediaId: 'media.alpha.jug', layout: 'side-by-side',
  title: 'The dancer’s jug', artifactLabel: 'National Archaeological Museum, Athens · A 192',
  body: 'Look above the stripes, where the jug begins to narrow. The writer scratched through the dark surface to the lighter clay underneath.',
  scaleNote: 'The handle is hidden behind the neck in this view.',
  claimIds: ['claim.alpha.jug','claim.alpha.verse'], sourceIds: jugSources,
};
const word: LessonModule = {
  id: 'module.alpha.angles', type: 'evidence', mediaId: 'media.alpha.word', layout: 'side-by-side',
  title: 'The writing curves out of sight', artifactLabel: 'Two views of the same jug',
  body: 'Imagine turning the jug as you read from right to left. Find the little round O near the right side of each picture. That’s the middle of our word.',
  scaleNote: 'In reading order the alphas come first, third, seventh and ninth. Wear and glare make some of them hard to see.',
  claimIds: ['claim.alpha.jug','claim.alpha.word'], sourceIds: detailSources,
};
const card: KnowledgeCard = {
  id: 'card.alpha.dipylon', title: 'The Dancer’s Jug', category: 'artifact', cardClass: 'witness',
  date: {startYear: -740, endYear: -730, approximate: true, display: 'About 740–730 BCE'}, place: 'Athens, Greece',
  mediaId: 'media.alpha.jug', depictionLabel: jugLabel,
  significance: 'A Greek writer used a borrowed letter to spell the sound “ah” four times in a single word.',
  revealTitle: 'Four alphas', revealBody: 'You sounded out a word scratched into clay over 2,700 years ago. It tells us how the dancer moved.',
  facts: ['Someone scratched the verse after the jug was fired.', 'The writing runs from right to left.', 'Four sideways alphas spell “ah” in atalōtata.', 'The jug itself might have been the prize.'],
  recallPrompt: 'What new job did Greek writers give the first Phoenician letter?',
  lessonIds: [lessonId], unlockLessonId: lessonId, sourceIds: [...jugSources, 'source.alpha.drawing','source.alpha.script','source.alpha.compare'],
};

const sections: Lesson['sections'] = [
  {
    id: "section.alpha.jug",
    heading: "The dancers on a Greek jug",
    purpose: "Open with the unfinished reward and the repeated letter in the line we can read.",
    modules: [
      {
        id: "module.alpha.jug",
        type: "prose",
        body: "“Of all the dancers, whoever moves most gracefully …”\n\nThat’s where the writing on a clay jug from Athens gets hard to read. Maybe the best dancer got to take home the jug itself.\n\nWe can still read the word that tells us how beautifully the dancer moved. It has four A’s lying on their sides. Each one stood for the vowel “ah,” as in “father.”\n\nHow did a letter that once marked a catch in your throat come to stand for “ah”?",
        claimIds: ["claim.alpha.jug", "claim.alpha.verse", "claim.alpha.prize", "claim.alpha.word", "claim.alpha.alpha", "claim.alpha.aleph"],
        sourceIds: ["source.alpha.jug", "source.alpha.reading", "source.alpha.drawing", "source.alpha.script", "source.alpha.sound", "source.alpha.compare"],
      },
    ],
  },
  {
    id: "section.alpha.ports",
    heading: "Phoenician traders and their writing",
    purpose: "Place the inscribed bowl among the people and goods moving across the Mediterranean.",
    modules: [
      {
        id: "module.alpha.ports",
        type: "prose",
        body: "The story of those A’s takes us across the Mediterranean Sea to the home of the [[Phoenicians]], along the coast of what’s now Lebanon.\n\nIn ports like Tyre, people made a costly purple dye from sea snails. Merchants traded across the sea for grain and oil.\n\nTheir writing traveled too. By about 900 BCE, well before anyone made the dancer’s jug, there was a bronze bowl on the island of Crete, far to the west. Between two bands of decoration just below the rim, someone had cut a line of Phoenician letters. It probably said who owned the bowl.\n\nSomewhere in all that coming and going, Greek speakers learned to write with Phoenician letters. We don’t know exactly where that happened. So how can we tell? Letter after letter has a similar shape and name in both alphabets. They even line up in much the same order.",
        claimIds: ["claim.alpha.coast", "claim.alpha.bowl", "claim.alpha.owner", "claim.alpha.borrowing", "claim.alpha.jug"],
        sourceIds: ["source.alpha.jug", "source.alpha.reading", "source.alpha.drawing", "source.alpha.coast", "source.alpha.contact", "source.alpha.bowl", "source.alpha.compare", "source.alpha.script"],
      },
      locator,
    ],
  },
  {
    id: "section.alpha.catch",
    heading: "The first Phoenician letter",
    purpose: "Let a reader distinguish the consonant at the beginning of aleph from the vowel that immediately follows.",
    modules: [
      {
        id: "module.alpha.catch",
        type: "prose",
        body: "Say “uh-oh” slowly. You may feel a tiny catch between “uh” and “oh.” For a moment your throat closes and the air stops. That catch is a consonant, just as much as the “t” in “top.”\n\nThe first letter of the Phoenician alphabet stood for that catch. Its name was [[aleph]]. In Phoenician the name started with the catch, followed straight away by an “ah” sound. If you hear only “ah” at the start when you say the name in English, you can imagine how easy it would be to miss that little catch.\n\nPhoenician speakers said vowels like “ah” all the time. When they wrote a word, they usually wrote down just the consonants. Readers who knew the word could fill in the vowels as they read.",
        claimIds: ["claim.alpha.aleph"],
        sourceIds: ["source.alpha.script", "source.alpha.sound", "source.alpha.compare"],
      },
    ],
  },
  {
    id: "section.alpha.change",
    heading: "From aleph to alpha",
    purpose: "Explain the new sound, then give the possible explanation for choosing it.",
    modules: [
      {
        id: "module.alpha.change",
        type: "prose",
        body: "Greek speakers had little use for a letter to mark that catch. In Greek, the catch made no difference to which word you were saying.\n\nBut listen to what comes right after it in the name aleph. There’s that “ah.” To a Greek listener, that might have sounded like the very beginning of the name.\n\nWe know what Greek writers did with the letter. They kept it first in the alphabet, called it [[alpha]] and used it to write “ah.” They gave other borrowed letters jobs as vowels too.",
        claimIds: ["claim.alpha.alpha", "claim.alpha.hearing", "claim.alpha.aleph", "claim.alpha.borrowing"],
        sourceIds: ["source.alpha.contact", "source.alpha.compare", "source.alpha.script", "source.alpha.sound"],
      },
    ],
  },
  {
    id: "section.alpha.word",
    heading: "The word on the jug",
    purpose: "Use the four marked vowels to recover the sense of the dancer’s word.",
    modules: [
      {
        id: "module.alpha.word",
        type: "prose",
        body: "The jug from Athens dates to about 740–730 BCE. After the clay had hardened in the potter’s fire, someone took a sharp point and scratched the verse around the jug’s shoulder, moving from right to left.\n\nHere’s the word with the four alphas, written here in familiar letters from left to right.\n\natalōtata\n\nTry it in five parts. A-ta-lō-ta-ta. Say “ah” for each a, and hold the o a little longer. Only the middle part has no alpha.\n\nIt means “most gracefully.” More than 2,700 years later, you can still sound out the praise that someone scratched into the clay.",
        claimIds: ["claim.alpha.jug", "claim.alpha.verse", "claim.alpha.word", "claim.alpha.alpha"],
        sourceIds: ["source.alpha.jug", "source.alpha.reading", "source.alpha.drawing", "source.alpha.script", "source.alpha.compare"],
      },
      jug,
      word,
    ],
  },
  {
    id: "section.alpha.questions",
    heading: "The letter on the jug",
    purpose: "Check the vowel value and invite a reasoned label for a borrowed and adapted sign.",
    modules: [
      {
        id: "module.alpha.sound",
        type: "prompt",
        promptId: "prompt.alpha.sound",
        claimIds: [],
        sourceIds: [],
      },
      {
        id: "module.alpha.label",
        type: "prompt",
        promptId: "prompt.alpha.label",
        claimIds: [],
        sourceIds: [],
      },
    ],
  },
];

const terms: Lesson['terms'] = [
  {
    id: "term.alpha.people",
    label: "Phoenicians",
    kind: "people",
    primarySectionId: "section.alpha.ports",
    definition: "People of Mediterranean coastal cities including Tyre. Their merchants traded by sea and their writing reached the island of Crete.",
    featured: true,
    gloss: "Seafaring people of the eastern Mediterranean",
    claimIds: ["claim.alpha.coast", "claim.alpha.bowl"],
    sourceIds: ["source.alpha.coast", "source.alpha.contact", "source.alpha.bowl"],
  },
  {
    id: "term.alpha.aleph",
    label: "aleph",
    kind: "word",
    primarySectionId: "section.alpha.catch",
    definition: "The first Phoenician letter. It stood for the little catch you can feel between the two parts of “uh-oh.”",
    featured: true,
    gloss: "First letter of the Phoenician alphabet",
    claimIds: ["claim.alpha.aleph"],
    sourceIds: ["source.alpha.script", "source.alpha.sound", "source.alpha.compare"],
  },
  {
    id: "term.alpha.alpha",
    label: "alpha",
    kind: "word",
    primarySectionId: "section.alpha.change",
    definition: "The first Greek letter. It has a name and shape related to Phoenician aleph.",
    featured: true,
    gloss: "First letter of the Greek alphabet",
    claimIds: ["claim.alpha.alpha", "claim.alpha.word"],
    sourceIds: ["source.alpha.script", "source.alpha.compare", "source.alpha.drawing", "source.alpha.reading", "source.alpha.jug"],
  },
];

const lesson: Lesson = {
  id: lessonId,
  status: 'published',
  legacyAliases: [],
  title: 'Alphabets Across the Mediterranean',
  orientationPlacement: 'after-opening',
  masthead: 'About 2,750 years ago',
  place: 'The Phoenician coast, Crete and Athens',
  chronology: { startYear: -1100, endYear: -600, display: 'About 1100–600 BCE', approximate: true },
  significance: 'A writer scratched a verse into a clay jug. Hidden in one word is the story of how a letter changed its sound.',
  learningOutcome: 'You sounded out the four alphas in a word praising a dancer.',
  sections,
  terms,
  sectionIdsRequired: sections.map(section => section.id),
  claimIds: claims.map(claim => claim.id),
  sourceIds: sources.map(source => source.id),
  heroMediaId: 'media.alpha.hero', heroLabel: 'Reconstruction',
  heroCaption: 'The verse praises a dancer. The artist imagined the gathering and how the dancers moved.',
  mediaIds: media.map(item => item.id), orientationMapModuleId: locator.id,
  promptIds: prompts.map(prompt => prompt.id),
};

export const alphaContent: AuthoredContentModule = {
  sources, claims, lessons: [lesson], prompts, media: [...media, {
    id: 'media.alpha.merchant-ship',
    locator: mediaLocator('media.alpha.merchant-ship'),
    alt: 'A sailor tosses a rope from a ship loaded with clay jars to a man reaching up from a small boat.',
    depictionMode: 'evidence-based-reconstruction',
    depictionLabel: 'A Phoenician ship comes in',
    rightsLabel: 'Chronos · AI-assisted illustration',
    sourceIds: ['source.alpha.coast', 'source.alpha.contact'],
    reviewStatus: 'approved',
    visualBriefRef: 'docs/research/alphabets-across-the-mediterranean.md#image-lifecycle'
  }], cards: [card],
};
