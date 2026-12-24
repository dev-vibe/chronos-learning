import { mediaLocator as sceneLocator } from '../shared/media-locator';
import type { Claim, Lesson, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';
import { wheelsMetalsAxeVisual, wheelsMetalsLocatorVisual, wheelsMetalsMedia, wheelsMetalsMediaSources, wheelsMetalsStandardVisual, wheelsMetalsWheelCard, wheelsMetalsWheelVisual } from './wheels-metals-media';

const lessonId = 'lesson.technology.wheels-metals-and-work';

const wheelsMetalsTextSources: Source[] = [
  { id: 'source.wheels-metals.bondar-2018', title: 'Prehistoric Innovations: Wheels and Wheeled Vehicles (Acta Archaeologica Academiae Scientiarum Hungaricae 69, 271–298)', url: 'https://ri.abtk.hu/images/letoltes_publ/bondar.maria/Bondar_Acta_2018_dec_102_tetelhez.pdf', publisher: 'Mária Bondár, Institute of Archaeology, Hungarian Academy of Sciences', accessedOn: '2026-10-29', licenseOrUse: 'Research citation and original paraphrase of the dated evidence tables and origin debate; no figures redistributed.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.mischka-2011', title: 'The Neolithic burial sequence at Flintbek LA 3, north Germany, and its cart tracks: a precise chronology (Antiquity 85)', url: 'https://www.uf.phil.fau.de/files/2019/07/The_Neolithic_burial_sequence_at_Flintbe.pdf', publisher: 'Doris Mischka, Antiquity', accessedOn: '2026-10-29', licenseOrUse: 'Research citation of the abstract and Table 3 of the supplementary extract, which state the cart-track date (3420–3385 cal BC) directly; corroborated by Bondár 2018 p. 282.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.velusek-2009', title: 'Prehistoric wooden wheel with an axle from the pile-dwelling Stare gmajne at the Ljubljansko barje (chapter 8 of Stare gmajne Pile-Dwelling Settlement and Its Era, pp. 197–222)', url: 'https://omp.zrc-sazu.si/zalozba/catalog/book/755', publisher: 'Anton Velušček, Katarina Čufar and Martin Zupančič, ZRC SAZU', accessedOn: '2026-10-29', licenseOrUse: 'Monograph licensed CC BY-NC-SA 4.0; original paraphrase and one short quotation; figures not redistributed pending rights review.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.ljubljana-record', title: 'Wheel with an axle, MGML 510:LJU;0035518 and 0035519', url: 'https://dlib.si/details/URN:NBN:SI:IMG-TJ61ZZV7', publisher: 'City Museum of Ljubljana (MGML) via dLib.si', accessedOn: '2026-10-29', licenseOrUse: 'Holding-museum object record; research citation only. Image rights unresolved.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.alacoque-2024', title: 'Reconstructing the invention of the wheel using computational structural analysis and design (Royal Society Open Science 11: 240373)', url: 'https://par.nsf.gov/servlets/purl/10568812', publisher: 'Lee R. Alacoque, Richard W. Bulliet and Kai A. James', accessedOn: '2026-10-29', licenseOrUse: 'Research citation of a labelled hypothesis and its stated limits.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.artioli-2017', title: 'Long-distance connections in the Copper Age: New evidence from the Alpine Iceman’s copper axe (PLOS ONE 12(7): e0179263)', url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0179263', publisher: 'Gilberto Artioli et al., PLOS ONE', accessedOn: '2026-10-29', licenseOrUse: 'CC BY 4.0 article; original paraphrase of the abstract and Discussion.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.iceman-equipment', title: 'Ötzi’s equipment', url: 'https://www.iceman.it/en/oetzi/equipment', publisher: 'South Tyrol Museum of Archaeology', accessedOn: '2026-10-29', licenseOrUse: 'Holding-museum description; research paraphrase only. Image rights not stated.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.iceman-discovery', title: 'The discovery', url: 'https://www.iceman.it/en/the-discovery/', publisher: 'South Tyrol Museum of Archaeology', accessedOn: '2026-10-29', licenseOrUse: 'Holding-museum account of the 1991 find; research paraphrase only.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.radivojevic-2015', title: 'Inventing Metallurgy in Western Eurasia: a Look Through the Microscope Lens (Cambridge Archaeological Journal 25: 321–338)', url: 'https://discovery.ucl.ac.uk/id/eprint/1470180/', publisher: 'Miljana Radivojević, Cambridge Archaeological Journal', accessedOn: '2026-10-29', licenseOrUse: 'Abstract cited for Belovode c. 5000 BC and an independent Balkan trajectory; corroborated in Radivojević et al. 2017, Discussion (author manuscript p. 36).', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.catalhoyuk-2017', title: 'Repealing the Çatalhöyük extractive metallurgy: the green, the fire and the ‘slag’ (Journal of Archaeological Science, 2017; author manuscript)', url: 'https://discovery.ucl.ac.uk/id/eprint/1571679/', publisher: 'Miljana Radivojević, Thilo Rehren, Shahina Farid, Ernst Pernicka and Duygu Camurcuoğlu', accessedOn: '2026-10-29', licenseOrUse: 'Author manuscript read in full: Abstract (fired green pigment in a burial, later burned) and Discussion p. 36 (single-origin “Exhibit #1” removed; probably independent origins in the Balkans and possibly Iran).', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.roberts-2009', title: 'Development of metallurgy in Eurasia (Antiquity 83: 1012–1022)', url: 'https://www.cambridge.org/core/journals/antiquity/article/abs/development-of-metallurgy-in-eurasia/2BB96AE4AD941576C0F51F4B661C3743', publisher: 'Benjamin W. Roberts, Christopher P. Thornton and Vincent C. Pigott, Antiquity', accessedOn: '2026-10-29', licenseOrUse: 'Abstract cited for the single-invention position; the position is also summarized in Radivojević et al. 2017, Introduction. Full article paywalled; no further claims rest on it.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.arslantepe-unesco', title: 'Arslantepe Mound: nomination for inscription on the World Heritage List', url: 'https://whc.unesco.org/document/172312', publisher: 'Republic of Türkiye, UNESCO World Heritage Centre', accessedOn: '2026-10-29', licenseOrUse: 'Research citation of pp. 4, 17, 26 and 54; images not redistributed.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.berger-2023', title: 'Why Central Asia’s Mushiston is not a source for the Late Bronze Age tin ingots from the Uluburun shipwreck (Frontiers in Earth Science 11: 1211478)', url: 'https://www.frontiersin.org/journals/earth-science/articles/10.3389/feart.2023.1211478/full', publisher: 'Daniel Berger, Kai Kaniuth, Gerhard Brügmann and Ernst Pernicka', accessedOn: '2026-10-29', licenseOrUse: 'CC BY article; Introduction used for the timing of widespread bronze and the open tin question.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.klein-2016', title: 'Objects from the Ur Collection of the British Museum: Sampling and Analytical Investigations (Metalla 22.1: 89–97)', url: 'https://www.bergbaumuseum.de/fileadmin/forschung/zeitschriften/metalla/22.1/metalla-22-1-royal-tombs-of-ur-mesopotamia-klein-hauptmann.pdf', publisher: 'Sabine Klein, Susan La Niece and Andreas Hauptmann, Deutsches Bergbau-Museum', accessedOn: '2026-10-29', licenseOrUse: 'Research citation of analytical results pp. 80, 95–96.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.bm-standard', title: 'The Standard of Ur, 121201', url: 'https://www.britishmuseum.org/collection/object/W_1928-1010-3', publisher: 'British Museum', accessedOn: '2026-10-29', licenseOrUse: 'Holding-museum object record; image licence to be confirmed before use.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.horne-1998', title: 'Ur and Its Treasures (Expedition 40.2)', url: 'https://www.penn.museum/sites/expedition/ur-and-its', publisher: 'Lee Horne, Penn Museum', accessedOn: '2026-10-29', licenseOrUse: 'Museum specialist synthesis; original paraphrase only.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.bennett-2022', title: 'The genetic identity of the earliest human-made hybrid animals, the kungas of Syro-Mesopotamia (Science Advances 8: eabm0218)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8759742', publisher: 'E. Andrew Bennett et al., Science Advances', accessedOn: '2026-10-29', licenseOrUse: 'Open-access article; original paraphrase of the abstract and Introduction.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.princeton-feline', title: 'Wheeled feline, Central Veracruz, AD 600–900', url: 'https://artmuseum.princeton.edu/art/stories-perspectives/wheeled-feline', publisher: 'Princeton University Art Museum', accessedOn: '2026-10-29', licenseOrUse: 'Museum interpretation; research paraphrase only.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.cabinet-2013', title: 'Wheels (editorial, Cabinet issue 51)', url: 'https://cabinetmagazine.org/issues/51/editorial2.php', publisher: 'Cabinet magazine, citing Diehl and Mandeville, Antiquity 1987', accessedOn: '2026-10-29', licenseOrUse: 'Secondary summary of the two reasons usually proposed (no draft animals, rugged land), used only for a claim about what researchers suggest; Diehl and Mandeville 1987 (Antiquity) abstract checked and does not contradict it.', reviewStatus: 'reviewed' },
  { id: 'source.wheels-metals.silver-copper', title: 'The Debate between Silver and Copper (ETCSL 5.3.6)', url: 'https://etcsl.orinst.ox.ac.uk/section5/tr536.htm', publisher: 'Electronic Text Corpus of Sumerian Literature, University of Oxford', accessedOn: '2026-10-29', licenseOrUse: 'Translation paraphrased; no extended quotation.', reviewStatus: 'reviewed' },
];

const c = (id: string, statement: string, kind: Claim['kind'], certainty: Claim['certainty'], sourceIds: string[], reviewStatus: Claim['reviewStatus'] = 'reviewed'): Claim => ({ id, statement, kind, certainty, sourceIds, reviewStatus });

export const wheelsMetalsSources: Source[] = [...wheelsMetalsTextSources, ...wheelsMetalsMediaSources];

export const wheelsMetalsClaims: Claim[] = [
  c('claim.wheels-metals.iceman-find', 'In September 1991 two hikers found the body of a man in melting ice high in the Alps on the Austria–Italy border; he had died around 3300 BCE.', 'observation', 'high', ['source.wheels-metals.iceman-discovery', 'source.wheels-metals.artioli-2017']),
  c('claim.wheels-metals.axe-making', 'Ötzi’s axe blade is almost pure copper, cast in a mold, hammered and re-sharpened, and fixed into a yew handle with birch tar and leather straps.', 'observation', 'high', ['source.wheels-metals.iceman-equipment']),
  c('claim.wheels-metals.axe-tuscany', 'Lead-isotope measurements show that the copper in Ötzi’s axe came from ores in southern Tuscany, not from the Alps.', 'interpretation', 'high', ['source.wheels-metals.artioli-2017', 'source.wheels-metals.iceman-equipment']),
  c('claim.wheels-metals.axe-status', 'Around this time copper axes were valuable objects, often owned by high-ranking men and buried with them.', 'interpretation', 'moderate', ['source.wheels-metals.iceman-equipment']),
  c('claim.wheels-metals.belovode', 'People at Belovode, in present-day Serbia, were smelting copper from ore by about 5000 BCE, the earliest smelting yet found.', 'observation', 'high', ['source.wheels-metals.radivojevic-2015', 'source.wheels-metals.catalhoyuk-2017']),
  c('claim.wheels-metals.several-origins', 'Researchers disagree about whether metalworking was invented once and spread, or began separately in more than one region; many now favor more than one beginning.', 'interpretation', 'contested', ['source.wheels-metals.radivojevic-2015', 'source.wheels-metals.roberts-2009', 'source.wheels-metals.catalhoyuk-2017']),
  c('claim.wheels-metals.catalhoyuk', 'Supposed copper-smelting waste from Çatalhöyük turned out, on reanalysis in 2017, to be copper mineral scorched by an accidental fire.', 'interpretation', 'high', ['source.wheels-metals.catalhoyuk-2017']),
  c('claim.wheels-metals.metal-chain', 'Making a copper tool required a sequence of skilled tasks: getting ore, smelting it in a very hot fire, casting the metal in a mold and finishing it by hammering and sharpening.', 'interpretation', 'high', ['source.wheels-metals.radivojevic-2015', 'source.wheels-metals.iceman-equipment', 'source.wheels-metals.arslantepe-unesco']),
  c('claim.wheels-metals.arslantepe', 'A palace building at Arslantepe in eastern Anatolia, dated about 3400–3100 BCE, held nine swords and twelve spearheads of arsenical copper, some inlaid with silver; the swords are the earliest known.', 'observation', 'high', ['source.wheels-metals.arslantepe-unesco']),
  c('claim.wheels-metals.arslantepe-workshop', 'A metalworker’s workshop with many molds at Arslantepe indicates highly specialized craft work.', 'interpretation', 'moderate', ['source.wheels-metals.arslantepe-unesco']),
  c('claim.wheels-metals.bronze', 'Bronze, copper mixed with tin, came into widespread use in the Middle East in the late fourth and third millennia BCE; at Ur, analyzed objects contain roughly 6–13 percent tin.', 'observation', 'high', ['source.wheels-metals.berger-2023', 'source.wheels-metals.klein-2016']),
  c('claim.wheels-metals.wheel-spread', 'Evidence of wheeled vehicles appears between about 3650 and 3300 BCE in northern Germany, southern Poland, the Carpathian Basin and Mesopotamia, with wooden wheels in the Alps soon after.', 'observation', 'high', ['source.wheels-metals.bondar-2018', 'source.wheels-metals.mischka-2011']),
  c('claim.wheels-metals.origin-unknown', 'Researchers do not know where the first wheeled vehicle was built; the older view of a Mesopotamian origin has been weakened by equally early European evidence.', 'interpretation', 'contested', ['source.wheels-metals.bondar-2018', 'source.wheels-metals.velusek-2009']),
  c('claim.wheels-metals.miners-hypothesis', 'A 2024 engineering study proposes that copper miners in the Carpathian region developed early wheeled carts, but no direct evidence of such carts in mines has been found.', 'interpretation', 'low', ['source.wheels-metals.alacoque-2024']),
  c('claim.wheels-metals.ljubljana-find', 'In 2002 archaeologists found a wooden wheel with its axle in a drainage ditch at the Stare Gmajne pile-dwelling site in the Ljubljana Marshes; at first it looked like modern rubbish, and a digging machine had already cut away about a third of it.', 'observation', 'high', ['source.wheels-metals.velusek-2009', 'source.wheels-metals.ljubljana-record']),
  c('claim.wheels-metals.ljubljana-date', 'Radiocarbon dating and the age of the settlement place the wheel at about 5,150 years old, around 3200 BCE.', 'observation', 'high', ['source.wheels-metals.velusek-2009', 'source.wheels-metals.bondar-2018']),
  c('claim.wheels-metals.ljubljana-construction', 'The wheel is about 70 cm across, made of two ash planks from a tree more than 80 years old and joined by four oak battens; the square end of the oak axle fitted the hub, so wheel and axle turned together.', 'observation', 'high', ['source.wheels-metals.velusek-2009', 'source.wheels-metals.ljubljana-record']),
  c('claim.wheels-metals.ljubljana-skill', 'The researchers conclude that the wheel was made by a skilled wheelwright drawing on a long technical tradition, not as an experiment.', 'interpretation', 'moderate', ['source.wheels-metals.velusek-2009', 'source.wheels-metals.ljubljana-record']),
  c('claim.wheels-metals.ljubljana-repair', 'A small extra wedge added later to the axle suggests the wheel had begun to work loose and was repaired.', 'interpretation', 'moderate', ['source.wheels-metals.velusek-2009']),
  c('claim.wheels-metals.oxen', 'Early wagons were usually pulled by pairs of oxen, castrated bulls trained for work, which required new ways of raising cattle; the strain of pulling can show in their bones.', 'interpretation', 'moderate', ['source.wheels-metals.bondar-2018']),
  c('claim.wheels-metals.veracruz', 'In Central Veracruz, Mexico, people made small clay animal figures on wheels around 600–900 CE, but no wheeled vehicles are known from the ancient Americas.', 'observation', 'high', ['source.wheels-metals.princeton-feline']),
  c('claim.wheels-metals.veracruz-why', 'Why wheels were not used for transport in the ancient Americas is still debated; suggested reasons include the lack of animals that could be trained to pull and rugged land.', 'interpretation', 'contested', ['source.wheels-metals.princeton-feline', 'source.wheels-metals.cabinet-2013']),
  c('claim.wheels-metals.ur-standard', 'The Standard of Ur, made around 2550–2400 BCE of shell, red limestone and lapis lazuli set in bitumen, shows four-wheeled vehicles each pulled by a team of four animals.', 'observation', 'high', ['source.wheels-metals.bm-standard']),
  c('claim.wheels-metals.kungas', 'DNA from animal burials in northern Syria shows that kungas were bred from domestic donkeys and wild asses; texts prized them for pulling four-wheeled war wagons, and they likely appear on the Standard of Ur.', 'interpretation', 'moderate', ['source.wheels-metals.bennett-2022']),
  c('claim.wheels-metals.ur-imports', 'Southern Mesopotamia had few natural resources and no gold deposits; the lapis lazuli in Ur’s royal tombs probably came from Afghanistan.', 'interpretation', 'moderate', ['source.wheels-metals.horne-1998']),
  c('claim.wheels-metals.ur-metal-sources', 'Copper-based objects from Ur include both tin bronze and arsenical copper; much of the copper probably came from Oman, while the source of the tin is still unknown.', 'interpretation', 'moderate', ['source.wheels-metals.klein-2016']),
  c('claim.wheels-metals.copper-debate', 'In a Sumerian debate poem, Copper boasts that its hoes, axes and sickles do the work of farming and building, while Silver belongs in palaces.', 'later-tradition', 'high', ['source.wheels-metals.silver-copper']),
  c('claim.wheels-metals.otzi-own-gear', 'Ötzi was skilled at making and repairing his own equipment: he was turning a yew stave into a new bow, probably with his copper axe, sharpened his flint tools with an antler-tipped retoucher and mended his clothes with grass.', 'interpretation', 'high', ['source.wheels-metals.iceman-equipment']),
  c('claim.wheels-metals.axe-use', 'A copper axe of Ötzi’s time was used for felling trees and working wood, and was also a powerful weapon.', 'observation', 'high', ['source.wheels-metals.iceman-equipment']),
  c('claim.wheels-metals.tin-scarce', 'Compared with copper, which is found almost everywhere, tin is much rarer and found only in some regions.', 'observation', 'high', ['source.wheels-metals.berger-2023']),
  c('claim.wheels-metals.ur-no-metal', 'Southern Mesopotamia has no metal-bearing deposits, so every metal object found at Ur was brought in from elsewhere.', 'observation', 'high', ['source.wheels-metals.klein-2016']),
  c('claim.wheels-metals.standard-purpose', 'Nobody knows what the Standard of Ur was for; the British Museum notes that where it was found may suggest it was carried on a pole in processions, which is why it is called a standard.', 'interpretation', 'contested', ['source.wheels-metals.bm-standard']),
  c('claim.wheels-metals.systems', 'Wheels and metals spread as systems of materials, animals and specialist skill rather than as single inventions, and rulers gathered many of their products.', 'interpretation', 'moderate', ['source.wheels-metals.bondar-2018', 'source.wheels-metals.velusek-2009', 'source.wheels-metals.artioli-2017', 'source.wheels-metals.horne-1998']),
];

export const wheelsMetalsPrompts: UnderstandingPrompt[] = [
  {
    id: 'prompt.wheels-metals.loaded-cart', lessonId, kind: 'supported-selection', required: true,
    bestOptionId: 'option.wheels-metals.draft-power',
    question: 'A wheeled toy could roll in ancient Mexico. What might have made it hard to move a loaded cart there?',
    hint: 'In “What a wheel needed to work”, imagine moving the clay animal with one hand. What would it take to move a loaded cart up a slope?',
    explanation: 'The clay animals rolled, so their makers understood wheels and axles. Many researchers think the lack of suitable animals to pull heavy loads helps explain why carts never caught on. Steep or rough ground may also have played a part. Researchers still debate the reasons.',
    options: [
      { id: 'option.wheels-metals.draft-power', label: 'Finding animals strong enough to pull the load.', feedback: 'Yes. A toy needs a push. Getting a loaded cart up a slope takes far more pulling power. Many researchers think the lack of suitable animals made that difficult.' },
      { id: 'option.wheels-metals.axle-knowledge', label: 'Figuring out how to make a wheel roll.', feedback: 'Try rolling the clay animal in your mind. What did its maker already know how to do?' },
      { id: 'option.wheels-metals.timber', label: 'Finding trees strong enough for wheels.', feedback: 'Strong wood mattered for the wheel in Slovenia. Imagine the wheels are ready. What would it take to get the cart moving?' },
    ],
  },
  {
    id: 'prompt.wheels-metals.otzi-toolkit', lessonId, kind: 'concise-explanation', required: true, minimumResponseLength: 20,
    question: 'Would you go to the trouble of getting copper for an axe like Ötzi’s? Give one reason.',
    hint: 'Think about what a copper axe could do and how far the metal traveled. Try “For me, the axe would…”',
    explanation: 'I’d want the copper axe. It could fell a tree, and I could sharpen it again. Or I might stick with flint because I could chip a new edge myself. Ötzi carried both.',
  },
];

const openingSection = 'section.wheels-metals.copper-axe';
const metalSection = 'section.wheels-metals.making-metal';
const ljubljanaSection = 'section.wheels-metals.ljubljana-wheel';
const needsSection = 'section.wheels-metals.what-wheels-needed';
const urSection = 'section.wheels-metals.ur';

export const wheelsMetalsTerms: NonNullable<Lesson['terms']> = [
  { id: 'term.wheels-metals.otzi', label: 'Ötzi', aliases: ['Ötzi’s'], kind: 'person', featured: true, primarySectionId: openingSection,
    gloss: 'Man found in Alpine ice with a copper axe',
    definition: 'A man who died high in the Alps around 3300 BCE. In 1991, melting ice uncovered his body and the tools he carried.',
    claimIds: ['claim.wheels-metals.iceman-find'], sourceIds: ['source.wheels-metals.iceman-discovery'] },
  { id: 'term.wheels-metals.ore', label: 'ore', kind: 'word', primarySectionId: metalSection,
    definition: 'Rock with metal inside it. Miners dug it up so that people could get the metal out in a very hot fire.',
    claimIds: ['claim.wheels-metals.metal-chain'], sourceIds: ['source.wheels-metals.radivojevic-2015'] },
  { id: 'term.wheels-metals.smelting', label: 'smelting', kind: 'word', featured: true, primarySectionId: metalSection,
    gloss: 'Getting metal out of rock with fire',
    definition: 'Heating ore in a fire much hotter than a cooking fire, so that the metal comes out of the rock.',
    claimIds: ['claim.wheels-metals.metal-chain'], sourceIds: ['source.wheels-metals.radivojevic-2015'] },
  { id: 'term.wheels-metals.alloy', label: 'alloy', kind: 'word', primarySectionId: metalSection,
    definition: 'A metal made by mixing a metal with something else. Copper mixed with arsenic or tin is harder than pure copper.',
    claimIds: ['claim.wheels-metals.arslantepe', 'claim.wheels-metals.bronze'], sourceIds: ['source.wheels-metals.arslantepe-unesco', 'source.wheels-metals.berger-2023'] },
  { id: 'term.wheels-metals.bronze', label: 'bronze', kind: 'word', featured: true, primarySectionId: metalSection,
    gloss: 'Copper mixed with tin',
    definition: 'Copper mixed with tin. It is harder than copper, but tin is found in only a few places.',
    claimIds: ['claim.wheels-metals.bronze', 'claim.wheels-metals.tin-scarce'], sourceIds: ['source.wheels-metals.berger-2023'] },
  { id: 'term.wheels-metals.ljubljana-marshes', label: 'Ljubljana Marshes', kind: 'place', featured: true, primarySectionId: ljubljanaSection,
    gloss: 'Wet land in Slovenia where the wheel was found',
    definition: 'Wet land near the city of Ljubljana in Slovenia. About 5,000 years ago, villages of houses on posts stood here beside a lake.',
    claimIds: ['claim.wheels-metals.ljubljana-find'], sourceIds: ['source.wheels-metals.velusek-2009'] },
  { id: 'term.wheels-metals.wheelwright', label: 'wheelwright', aliases: ['wheelwrights'], kind: 'word', featured: true, primarySectionId: ljubljanaSection,
    gloss: 'A woodworker who makes wheels',
    definition: 'A skilled woodworker who makes and mends wheels.',
    claimIds: ['claim.wheels-metals.ljubljana-skill'], sourceIds: ['source.wheels-metals.velusek-2009'] },
  { id: 'term.wheels-metals.oxen', label: 'oxen', kind: 'word', primarySectionId: needsSection,
    definition: 'Male cattle that have had an operation so they cannot father calves, which makes them calmer and easier to train. Pairs of oxen pulled the first carts.',
    claimIds: ['claim.wheels-metals.oxen'], sourceIds: ['source.wheels-metals.bondar-2018'] },
  { id: 'term.wheels-metals.ur', label: 'Ur', aliases: ['Ur’s'], kind: 'place', featured: true, primarySectionId: urSection,
    gloss: 'City in southern Iraq with royal tombs',
    definition: 'A city in southern Iraq. Its rulers were buried around 2500 BCE in tombs full of treasure made from faraway materials.',
    claimIds: ['claim.wheels-metals.ur-standard', 'claim.wheels-metals.ur-imports'], sourceIds: ['source.wheels-metals.bm-standard', 'source.wheels-metals.horne-1998'] },
  { id: 'term.wheels-metals.standard-of-ur', label: 'Standard of Ur', kind: 'thing', primarySectionId: urSection,
    definition: 'A box from a royal tomb at Ur, decorated with pictures made of shell and stone. It may have been carried on a pole like a flag, or “standard”.',
    claimIds: ['claim.wheels-metals.ur-standard', 'claim.wheels-metals.standard-purpose'], sourceIds: ['source.wheels-metals.bm-standard'] },
  { id: 'term.wheels-metals.kunga', label: 'kunga', aliases: ['kungas'], kind: 'word', featured: true, primarySectionId: urSection,
    gloss: 'Bred from tame and wild donkeys',
    definition: 'An animal bred from a tame donkey and a wild donkey. Written records say kungas were valued for pulling war wagons.',
    claimIds: ['claim.wheels-metals.kungas'], sourceIds: ['source.wheels-metals.bennett-2022'] },
];

const sections: Lesson['sections'] = [
  {
    id: openingSection, heading: 'A copper axe in the Alps', purpose: 'Open on Ötzi and his tools: he made and mended much of his own gear, but his copper blade came from people far away. Raise the lesson’s question about what new tools took.',
    modules: [
      { id: 'module.wheels-metals.opening', type: 'prose', claimIds: ['claim.wheels-metals.iceman-find', 'claim.wheels-metals.otzi-own-gear', 'claim.wheels-metals.axe-making', 'claim.wheels-metals.axe-status', 'claim.wheels-metals.axe-use', 'claim.wheels-metals.axe-tuscany', 'claim.wheels-metals.wheel-spread'], sourceIds: ['source.wheels-metals.iceman-discovery', 'source.wheels-metals.iceman-equipment', 'source.wheels-metals.artioli-2017', 'source.wheels-metals.bondar-2018'], body: 'In September 1991, two hikers spotted a body in the melting ice high in the Alps. The man we call [[Ötzi]] had died there about 5,300 years ago, around 3300 BCE. Frozen beside him was a bow he hadn’t finished making.\n\nÖtzi had been carving it from a long piece of yew. He was handy with repairs, too. He’d mended his clothes with grass. For his knife and arrowheads he carried a little tool tipped with antler. He could use it to chip a fresh, sharp edge into the hard stone called flint.\n\nHe probably carved the bow with his axe. He could fell a tree with its copper blade, shape the wood and sharpen the blade again when it wore dull. Copper axes were so valuable that powerful men were often buried with them.\n\nWe don’t know who made this blade. But in 2017, scientists traced its copper by testing tiny amounts of another metal trapped inside it. Traces of lead in the blade matched those in copper from the hills of central Italy, hundreds of kilometres to the south.\n\nAround the same time Ötzi was carving his bow, people across Europe and western Asia were putting wheels on carts and wagons.' },
      wheelsMetalsAxeVisual,
      { id: 'guess.wheels-metals.what-it-took', type: 'guess', claimIds: ['claim.wheels-metals.systems'], sourceIds: ['source.wheels-metals.artioli-2017', 'source.wheels-metals.velusek-2009'], question: 'What do you think it took to make a copper axe, or a cart that rolled on wheels, back then?', sentenceStarter: 'It took', payoffModuleId: 'module.wheels-metals.closing' },
    ],
  },
  {
    id: metalSection, heading: 'How rock became metal', purpose: 'Show that turning rock into a metal tool took a chain of skilled jobs, that smelting began early, probably in more than one region, and that harder bronze needed tin from far away.',
    modules: [
      { id: 'module.wheels-metals.smelting', type: 'prose', claimIds: ['claim.wheels-metals.metal-chain', 'claim.wheels-metals.belovode', 'claim.wheels-metals.several-origins'], sourceIds: ['source.wheels-metals.radivojevic-2015', 'source.wheels-metals.roberts-2009', 'source.wheels-metals.catalhoyuk-2017'], body: 'You can chip a sharp edge straight into a piece of flint. Try that with a piece of copper [[ore]] and you’ll still have rock with copper locked inside it.\n\nTo get the copper out, people heated the ore in a fire far hotter than a cooking fire. We call this [[smelting]]. By about 5000 BCE people in what is now Serbia were already smelting copper. That’s over 1,500 years before Ötzi lived. Researchers still debate whether people in several regions worked it out independently.' },
      { id: 'module.wheels-metals.metal-chain', type: 'knowledge', eyebrow: 'Four jobs between rock and blade', title: 'From ore to blade', body: 'Follow a piece of copper from the hillside to the edge of an axe. Different people often took on different jobs along the way.', claimIds: ['claim.wheels-metals.metal-chain', 'claim.wheels-metals.arslantepe-workshop', 'claim.wheels-metals.axe-making'], sourceIds: ['source.wheels-metals.radivojevic-2015', 'source.wheels-metals.arslantepe-unesco', 'source.wheels-metals.iceman-equipment'], items: [
        { label: 'Finding and digging ore', detail: 'Miners had to recognize rock that held copper and dig it out.' },
        { label: 'Smelting', detail: 'A hot enough fire freed the copper from the rock.' },
        { label: 'Casting', detail: 'A smith poured liquid copper into a mold shaped like an axe blade.' },
        { label: 'Hammering and sharpening', detail: 'Hammering hardened the edge. The smith sharpened it so it could cut wood.' },
      ] },
      { id: 'module.wheels-metals.alloys', type: 'prose', claimIds: ['claim.wheels-metals.arslantepe', 'claim.wheels-metals.arslantepe-workshop', 'claim.wheels-metals.bronze', 'claim.wheels-metals.tin-scarce'], sourceIds: ['source.wheels-metals.arslantepe-unesco', 'source.wheels-metals.berger-2023'], body: 'Pure copper is fairly soft. In a palace in what is now eastern Turkey, archaeologists found nine swords from around Ötzi’s time, among the oldest ever found. The copper in them contains a little arsenic. A mixture like this is called an [[alloy]], and this one is harder than pure copper. A workshop at the site held molds for casting metal.\n\nIn the centuries after Ötzi, more and more smiths across western Asia used another hard alloy, [[bronze]]. They made it by mixing tin with copper.\n\nNow imagine your workshop has plenty of copper and a fire hot enough to melt it. You still can’t turn that copper into bronze until you get tin. Tin is much rarer than copper. Most smiths depended on traders to bring it from far away.' },
    ],
  },
  {
    id: 'section.wheels-metals.wheels-appear', heading: 'Wheels appear across a wide region', purpose: 'Show that early carts turn up across a wide region within a few centuries, so the wheel cannot be traced to one inventor or one place.',
    modules: [
      { id: 'module.wheels-metals.wheel-evidence', type: 'knowledge', eyebrow: 'Four early traces of carts', title: 'Carts across a huge area', body: 'Where did people first build carts? These clues all date to between about 3650 and 3300 BCE. Only one is a mark left by a moving cart.', claimIds: ['claim.wheels-metals.wheel-spread'], sourceIds: ['source.wheels-metals.bondar-2018', 'source.wheels-metals.mischka-2011'], items: [
        { label: 'Cart tracks · northern Germany', detail: 'Tracks left by a cart’s wheels were preserved under a burial mound. They date to about 3400 BCE.' },
        { label: 'A drawing on a pot · southern Poland', detail: 'A pot has a drawing of what looks like a wagon with four wheels.' },
        { label: 'Clay wagons · Hungary', detail: 'Potters made cups shaped like wagons with four wheels.' },
        { label: 'Early writing · southern Iraq', detail: 'Some of the earliest writing, on clay tablets from a city in southern Iraq, includes a small picture of a wagon.' },
      ] },
      wheelsMetalsLocatorVisual,
      { id: 'module.wheels-metals.origin-question', type: 'prose', claimIds: ['claim.wheels-metals.wheel-spread', 'claim.wheels-metals.origin-unknown'], sourceIds: ['source.wheels-metals.bondar-2018', 'source.wheels-metals.velusek-2009'], body: 'The tracks in Germany tell us a cart rolled over that spot. The pictures and models tell us how far the idea had reached. But dates this old can be off by a century or two. The evidence in Europe is as early as the evidence in Iraq. We can’t tell who came first, or even whether people worked out the idea in more than one place.\n\nOne of the best clues to how people built those early wheels looked like a piece of modern rubbish.' },
    ],
  },
  {
    id: ljubljanaSection, heading: 'The Ljubljana Marshes wheel', purpose: 'Give the learner a close look at one surviving wheel and what its construction shows about the skill of the woodworker who made it.',
    modules: [
      { id: 'module.wheels-metals.wheel-find', type: 'prose', claimIds: ['claim.wheels-metals.ljubljana-find', 'claim.wheels-metals.ljubljana-date'], sourceIds: ['source.wheels-metals.velusek-2009', 'source.wheels-metals.ljubljana-record', 'source.wheels-metals.bondar-2018'], body: 'In 2002, an archaeologist spotted what looked like a discarded barrel lid sticking out of a ditch wall in the [[Ljubljana Marshes]] in Slovenia. A digging machine had already sliced away a third of it.\n\nThe team was studying wood from ancient villages where houses stood on posts beside a lake. When they cleared the mud away, they found a wheel. Its axle, the wooden bar that joined two wheels under a cart, was still in place. Tests dated the wheel to around 3200 BCE, about 5,150 years ago.' }, wheelsMetalsWheelVisual,
      { id: 'module.wheels-metals.wheel-close-read', type: 'knowledge', eyebrow: 'What the maker had to know', title: 'How the wheel was made', body: 'The wheel is about 70 cm across and weighs over 20 kg. If you wanted it to spin, would you cut a round hole or a square one in the middle?', claimIds: ['claim.wheels-metals.ljubljana-construction', 'claim.wheels-metals.ljubljana-repair'], sourceIds: ['source.wheels-metals.velusek-2009', 'source.wheels-metals.ljubljana-record'], items: [
        { label: 'Two planks of ash', detail: 'Both came from one ash tree more than 80 years old. The maker avoided the weak wood at the center of the trunk. Ash wood is tough and takes knocks well.' },
        { label: 'Four oak strips', detail: 'Wedge-shaped strips of oak were slid into grooves to lock the planks together, even as the wood swelled in rain and shrank in sun.' },
        { label: 'A square hole', detail: 'The oak axle had a square end that fit snugly into the hole. The wheel couldn’t spin around the axle. The two turned together. Picture the axle spinning under the cart while the cart stays upright.' },
        { label: 'A later repair', detail: 'Someone added a small wedge at the axle, probably to tighten a wheel that had worked loose.' },
      ] },
      { id: 'module.wheels-metals.wheel-meaning', type: 'prose', claimIds: ['claim.wheels-metals.ljubljana-skill', 'claim.wheels-metals.ljubljana-repair'], sourceIds: ['source.wheels-metals.velusek-2009'], body: 'That little wedge may be the best clue to what happened after the cart left its maker. Someone seems to have spotted a loose fit and known just how to fix it.\n\nWoodworkers who make and mend wheels are called [[wheelwrights]]. The choice of wood and the way the pieces lock together persuaded researchers that an experienced wheelwright built this one.' },
    ],
  },
  {
    id: needsSection, heading: 'What a wheel needed to work', purpose: 'Show that a wheel was useful only with trained animals, people to make and mend carts, and firm paths, using one comparison that ranks no one.',
    modules: [
      { id: 'module.wheels-metals.oxen', type: 'prose', claimIds: ['claim.wheels-metals.oxen', 'claim.wheels-metals.systems'], sourceIds: ['source.wheels-metals.bondar-2018'], body: 'You’ve fixed the wheel. Now try moving the loaded cart.\n\nIn Europe and western Asia, a pair of [[oxen]] usually pulled the first carts. Herders spent years raising these cattle and trained them to pull together under a yoke, a wooden bar across their necks. Even with a good team, you needed a path firm enough to carry those heavy wheels.' },
      { id: 'module.wheels-metals.veracruz', type: 'prose', claimIds: ['claim.wheels-metals.veracruz', 'claim.wheels-metals.veracruz-why'], sourceIds: ['source.wheels-metals.princeton-feline', 'source.wheels-metals.cabinet-2013'], body: 'Thousands of years later, in Veracruz, Mexico, people made little clay animals that rolled on wheels. Some date to around 600–900 CE. A push from one hand could set one moving.\n\nThe toys show their makers understood wheels and axles. Yet nobody has found a wheeled cart from the ancient Americas. Why? Many researchers point to a lack of large animals suitable for training to pull carts. Steep or rugged ground may also have made hauling loads difficult. The question is still open.' },
    ],
  },
  {
    id: urSection, heading: 'Wagons, bronze and the royal tombs of Ur', purpose: 'Show wheels and metal together in an early city that had to bring in every metal from far away, where the rulers got the finest of what specialists made.',
    modules: [
      { id: 'module.wheels-metals.standard', type: 'prose', claimIds: ['claim.wheels-metals.ur-standard', 'claim.wheels-metals.bronze', 'claim.wheels-metals.kungas'], sourceIds: ['source.wheels-metals.bm-standard', 'source.wheels-metals.klein-2016', 'source.wheels-metals.bennett-2022'], body: 'Back in southern Iraq around 2500 BCE, the city of [[Ur]] had rich farmland and no metal ore. Yet its rulers were buried with gold, bronze weapons and wagons.\n\nOne treasure from a royal tomb lets you see wagons like these in action. On a long box called the [[Standard of Ur]], tiny pieces of white shell, red stone and deep-blue stone set in black tar form a battle scene.\n\nLook along the bottom row. Each wagon has four solid wheels and a team of four animals to pull it. The animals were probably [[kungas]], bred from tame and wild donkeys. Written records tell us people prized them for pulling war wagons.' }, wheelsMetalsStandardVisual,
      { id: 'module.wheels-metals.ur-materials', type: 'prose', claimIds: ['claim.wheels-metals.ur-no-metal', 'claim.wheels-metals.ur-imports', 'claim.wheels-metals.ur-metal-sources', 'claim.wheels-metals.copper-debate'], sourceIds: ['source.wheels-metals.klein-2016', 'source.wheels-metals.horne-1998', 'source.wheels-metals.silver-copper'], body: 'Even the blue stone in that scene had made a long journey, probably from mountains far to the east. Much of Ur’s copper likely came by boat from what is now Oman. We still don’t know where its tin came from.\n\nIf you only saw the royal tombs, you might think metal was mostly for rulers. In a poem from this region, Copper gets into an argument with Silver over who does the real work. Silver gets to go to palace feasts. Copper boasts that its hoes cut weeds, its axes chop firewood and its sickles bring in the harvest.' },
      { id: 'module.wheels-metals.closing', type: 'prose', claimIds: ['claim.wheels-metals.systems', 'claim.wheels-metals.otzi-own-gear', 'claim.wheels-metals.axe-tuscany', 'claim.wheels-metals.ur-no-metal'], sourceIds: ['source.wheels-metals.artioli-2017', 'source.wheels-metals.iceman-equipment', 'source.wheels-metals.velusek-2009', 'source.wheels-metals.klein-2016'], body: 'Think back to Ötzi carving that bow. He could shape the wood himself. For the blade of his axe, he relied on people hundreds of kilometres away to get copper out of the rock. A cart owner relied on a wheelwright to fit the axle and herders to train the oxen. In Ur, a whole city relied on traders for the metal in everything from a ruler’s weapon to a farmer’s hoe.\n\nNow go back a few centuries to another city in southern Iraq, Uruk. There, archaeologists dug up something much less precious than copper. They found it by the thousand.' },
    ],
  },
  {
    id: 'section.wheels-metals.understanding', heading: 'Carts, tools and the people behind them', purpose: 'Check that learners can say what a wheel needed besides the idea of a wheel, and ask the big question: make your own tools, or depend on skilled people far away?',
    modules: [
      { id: 'module.wheels-metals.wheel-check', type: 'prompt', promptId: 'prompt.wheels-metals.loaded-cart', claimIds: ['claim.wheels-metals.veracruz', 'claim.wheels-metals.veracruz-why', 'claim.wheels-metals.oxen'], sourceIds: ['source.wheels-metals.princeton-feline', 'source.wheels-metals.cabinet-2013', 'source.wheels-metals.bondar-2018'] },
      { id: 'module.wheels-metals.needs-check', type: 'prompt', promptId: 'prompt.wheels-metals.otzi-toolkit', claimIds: ['claim.wheels-metals.otzi-own-gear', 'claim.wheels-metals.axe-use', 'claim.wheels-metals.axe-tuscany', 'claim.wheels-metals.tin-scarce', 'claim.wheels-metals.ljubljana-skill', 'claim.wheels-metals.ur-no-metal', 'claim.wheels-metals.systems'], sourceIds: ['source.wheels-metals.iceman-equipment', 'source.wheels-metals.artioli-2017', 'source.wheels-metals.berger-2023', 'source.wheels-metals.velusek-2009', 'source.wheels-metals.klein-2016'] },
    ],
  },
];

export const wheelsMetalsLesson: Lesson = {
  id: lessonId, legacyAliases: ['bronze_age_begins', 'bronze_spreads', 'wheel', 'wheel_legacy'], status: 'published', orientationMapModuleId: 'module.wheels-metals.locator',
  title: 'Wheels, Metals, and Specialized Work', masthead: 'About 5,600 to 4,000 years ago', place: 'Europe and western Asia · from the Alps to southern Iraq',
  chronology: { startYear: -3600, endYear: -2000, display: 'c. 3600–2000 BCE', approximate: true },
  heroMediaId: 'media.early-world.scene-10', heroLabel: 'Historical reconstruction',
  heroCaption: 'Ötzi carried an unfinished bow. The weather and the path through the mountains are imagined.',
  orientationPlacement: 'after-opening',
  significance: 'A man died high in the Alps with a copper axe. The metal had already travelled hundreds of kilometres. Who helped it get there?',
  learningOutcome: 'You followed a copper axe and a wooden wheel and saw how each depended on many people, materials and animals.',
  sectionIdsRequired: sections.map((section) => section.id), sections, terms: wheelsMetalsTerms,
  claimIds: wheelsMetalsClaims.map((claim) => claim.id), sourceIds: wheelsMetalsSources.map((source) => source.id), mediaIds: ['media.early-world.scene-10', ...wheelsMetalsMedia.map((media) => media.id)], promptIds: wheelsMetalsPrompts.map((prompt) => prompt.id),
};

const openingScene: import('../../src/domains/contracts').MediaAsset = {
  id: 'media.early-world.scene-10', locator: sceneLocator('media.early-world.scene-10'),
  alt: 'A lone figure carrying a long wooden stave crosses a snowy pass between cliffs.',
  depictionMode: 'evidence-based-reconstruction', depictionLabel: 'A Copper Age traveller · the Alps',
  sourceIds: ["source.wheels-metals.iceman-equipment","source.wheels-metals.iceman-discovery"], rightsLabel: 'Chronos · AI-assisted historical illustration',
  reviewStatus: 'approved', visualBriefRef: 'docs/research/early-world-revision.md#scene-10',
};

export const wheelsMetalsContent: AuthoredContentModule = { sources: wheelsMetalsSources, claims: wheelsMetalsClaims, media: [...wheelsMetalsMedia, openingScene], lessons: [wheelsMetalsLesson], prompts: wheelsMetalsPrompts, cards: [wheelsMetalsWheelCard] };
