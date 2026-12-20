import { mediaLocator as sceneLocator } from '../shared/media-locator';
import type { Claim, Lesson, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';
import { akkadLocatorVisual, akkadMedia, akkadMediaSources, akkadSealExampleVisual, akkadSteleVisual } from './akkad-media';

const lessonId = 'lesson.mesopotamia.akkadian-empire';

export const akkadSources: Source[] = [
  ...akkadMediaSources,
  { id: 'source.akkad.urkesh-door-sealing', title: 'Urkesh door sealing record, K01 object I0046', url: 'https://urkesh.org/mz/a/K01/d/I/0046.htm', publisher: 'Urkesh/Tell Mozan excavation project (Buccellati and Kelly-Buccellati)', accessedOn: '2026-11-01', licenseOrUse: 'Research citation; object record close-reviewed: type of object sealed “Door”; reverse shows the flat face against the door, two strands of rope and the peg impression. No image redistribution.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.met-period', title: 'The Akkadian Period (ca. 2350–2150 B.C.)', url: 'https://www.metmuseum.org/toah/hd/akka/hd_akka.htm', publisher: 'The Metropolitan Museum of Art', accessedOn: '2026-09-22', licenseOrUse: 'Research citation for rounded period and southern Mesopotamian setting; the essay’s absolute first-empire language is not adopted. No image redistribution.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.sargon-inscription', title: 'RIME 2.01.01.01 composite, P461926', url: 'https://cdli.earth/artifacts/461926', publisher: 'Cuneiform Digital Library Initiative / RIME', accessedOn: '2026-09-22', licenseOrUse: 'Research citation and short attributed paraphrase; Akkadian version lines 12–31 and 79–85 close-reviewed. Scholarly composite without an original findspot or image on the record.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.leilan', title: 'Acropolis Northwest — Akkadian Palace', url: 'https://leilan.yale.edu/about-project/excavations/acropolis-northwest-akkadian-palace', publisher: 'Yale Tell Leilan Project', accessedOn: '2026-09-22', licenseOrUse: 'Research citation; Akkadian conquest, schoolroom, palace and post-Akkadian sections close-reviewed. Page states no reprint without permission; no image copied.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.urkesh', title: 'Tar’am-Agade, Daughter of Naram-Sin, at Urkesh', url: 'https://urkesh.org/attach/Buccellati%202002%20Taram%20Agade%20Daughter%20of%20Naram%20Sin.pdf', publisher: 'Giorgio Buccellati and Marilyn Kelly-Buccellati, excavators of Urkesh (2002)', accessedOn: '2026-09-22', licenseOrUse: 'Research citation; pp. 1–4 excavation, sealings, Tar’am-Agade and alternative roles close-reviewed. No image redistribution established.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.louvre-stele', title: 'Victory Stele of Naram-Sin, SB 4', url: 'https://collections.louvre.fr/en/ark:/53355/cl010123450', publisher: 'Musée du Louvre, Département des Antiquités orientales', accessedOn: '2026-09-22', licenseOrUse: 'Research citation; object description, inscriptions and provenance close-reviewed. Image use requires separate rights review.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.weiss', title: 'The Genesis and Collapse of the Akkadian Empire: The Accidental Refraction of Historical Law', url: 'https://leilan.yale.edu/sites/default/files/publications/article-specific/weiss_and_courty_1993_genesis_collapse_akkadian_empire_in_liverani_ed_akkad_the_first_world_empire.pdf', publisher: 'Harvey Weiss and Marie-Agnès Courty, in Liverani (ed.), Akkad: The First World Empire (1993), pp. 131–155', accessedOn: '2026-09-22', licenseOrUse: 'Research citation for the Tell Leilan abandonment/aridity explanation; source argument reviewed alongside a recent countercase. No figure reuse.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.isotopes', title: 'Much ado about nothing: assessing the impact of the 4.2 kya event', url: 'https://doi.org/10.15184/aqy.2021.117', publisher: 'Arkadiusz Sołtysiak et al., Antiquity 95 (2021)', accessedOn: '2026-09-22', licenseOrUse: 'Open research citation; archaeological background, isotope results and conclusions close-reviewed. Figures require attribution and separate placement review.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.capital-review', title: 'Where Was the City of Akkade?', url: 'https://kokushikan.repo.nii.ac.jp/records/15919', publisher: 'Kawakami, Al-Rāfidān 44 (2023)', accessedOn: '2026-09-22', licenseOrUse: 'Research citation for unsettled capital-location proposals; no map reproduction.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.sargon-retinue', title: 'RIME 2.01.01.11 composite, P461937', url: 'https://cdli.earth/artifacts/461937', publisher: 'Cuneiform Digital Library Initiative / RIME', accessedOn: '2026-09-23', licenseOrUse: 'Research citation and short attributed quotation; Sumerian version col. v lines 9–13 and 34–37 and Akkadian version col. vi lines 11–16 and 41–44 close-reviewed. Scholarly composite without an original findspot or image on the record.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.possehl-meluhha', title: 'The Middle Asian Interaction Sphere', url: 'https://www.penn.museum/sites/expedition/the-middle-asian-interaction-sphere/', publisher: 'Gregory L. Possehl, Expedition magazine (2007), Penn Museum', accessedOn: '2026-09-23', licenseOrUse: 'Research citation for the identification of Dilmun, Magan and Meluhha; opening section on the Gulf trading lands close-reviewed. No image reuse.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.smarthistory-stele', title: 'Victory Stele of Naram-Sin', url: 'https://smarthistory.org/victory-stele-of-naram-sin/', publisher: 'Dr. Beth Harris and Dr. Steven Zucker, Smarthistory', accessedOn: '2026-09-23', licenseOrUse: 'Research citation for the horned helmet as a sign of divinity, the depicted enemies and the stele’s removal by Shutruk-Nahhunte; transcript close-reviewed. No image or video reuse.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.curse-etcsl', title: 'The cursing of Agade (ETCSL t.2.1.5), English translation', url: 'https://etcsl.orinst.ox.ac.uk/section2/tr215.htm', publisher: 'Electronic Text Corpus of Sumerian Literature, University of Oxford', accessedOn: '2026-09-23', licenseOrUse: 'Research citation and brief paraphrase of a later literary composition; lines 100–175 (temple attack and Gutians) and 272–281 (grass on the towpaths, closing praise) close-reviewed. Later tradition, not a record of events.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.met-seal-use', title: 'Cylinder seal and modern impression: geometric design, 62.70.76', url: 'https://www.metmuseum.org/art/collection/search/325481', publisher: 'The Metropolitan Museum of Art', accessedOn: '2026-11-01', licenseOrUse: 'Research citation for how cylinder seals were used (mark of ownership or identification; impressed on clay closing jars, doors and baskets, or rolled onto tablets); catalogue text close-reviewed. Early Dynastic object, not Akkadian; no image used.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.britannica-empire', title: 'Empire Definition & Meaning', url: 'https://www.britannica.com/dictionary/empire', publisher: 'Britannica Dictionary, Encyclopaedia Britannica, Inc.', accessedOn: '2026-11-01', licenseOrUse: 'Research citation for the everyday meaning of “empire” (lands or regions controlled by one ruler or government) in the term definition; definition 1 close-reviewed. No text reproduced beyond paraphrase.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.britannica-mesopotamia', title: 'History of Mesopotamia', url: 'https://www.britannica.com/place/Mesopotamia-historical-region-Asia', publisher: 'Encyclopaedia Britannica, Inc.', accessedOn: '2026-11-01', licenseOrUse: 'Research citation for the meaning and extent of Mesopotamia (land between the Tigris and Euphrates; now eastern Syria, southeastern Turkey and most of Iraq); opening section close-reviewed.', reviewStatus: 'reviewed' },
  { id: 'source.akkad.curse-cdli', title: 'CDLI Literary 000375 (Curse of Agade) composite, P469679', url: 'https://cdli.earth/artifacts/469679', publisher: 'Cuneiform Digital Library Initiative, after J. S. Cooper, The Curse of Agade (1983)', accessedOn: '2026-09-23', licenseOrUse: 'Research citation for the Old Babylonian date (c. 1900–1600 BCE) and multi-site witnesses of the poem; record metadata close-reviewed.', reviewStatus: 'reviewed' },
];

export const akkadClaims: Claim[] = [
  { id: 'claim.akkad.period', statement: 'About 2350–2150 BCE is a rounded teaching frame for the Akkadian period, not an exact interval for every site.', kind: 'interpretation', certainty: 'moderate', sourceIds: ['source.akkad.met-period'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.capital-location', statement: 'Agade is named in ancient records but its exact archaeological location has not been securely identified.', kind: 'interpretation', certainty: 'high', sourceIds: ['source.akkad.capital-review', 'source.akkad.sargon-inscription'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.conquest-claims', statement: 'Sargon’s royal inscription claims victories over Uruk, Ur and Umma and says citizens of Agade held governorships.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.sargon-inscription'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.winning-and-governing', statement: 'A military victory and continued government are different; governing places across distance required officials, supplies and relationships with local people.', kind: 'interpretation', certainty: 'moderate', sourceIds: ['source.akkad.sargon-inscription', 'source.akkad.leilan', 'source.akkad.urkesh'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.leilan-administration', statement: 'Tell Leilan preserves an Akkadian-period fortified administrative building, grain-processing spaces, sealings and tablets.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.leilan'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.leilan-work', statement: 'Grain processing and record keeping at Leilan show labor and supplies behind distant rule without revealing every worker’s experience.', kind: 'interpretation', certainty: 'moderate', sourceIds: ['source.akkad.leilan'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.taram-sealings', statement: 'Seal impressions found in the Urkesh palace name Tar’am-Agade as Naram-Sin’s daughter.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.urkesh'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.seal-example', statement: 'The Met displays an Akkadian-period cylinder seal with a modern impression of its design; it is not a Tar’am-Agade sealing or a find from Urkesh.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.met-seal-example'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.urkesh-relationship', statement: 'Tar’am-Agade’s sealings establish a royal-family connection at Urkesh but do not alone settle whether Akkad directly governed the city.', kind: 'interpretation', certainty: 'moderate', sourceIds: ['source.akkad.urkesh'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.stele-image', statement: 'Naram-Sin’s surviving victory stele depicts the king above and larger than his soldiers and the people they defeat.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.louvre-stele'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.stele-afterlife', statement: 'The stele is associated with Sippar, was later taken to Susa and given a second inscription there; much of its Akkadian inscription is lost.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.louvre-stele'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.uneven-change', statement: 'Late-third-millennium settlement changes differed across northern Mesopotamian sites, including abandonment at Leilan and continued occupation elsewhere.', kind: 'interpretation', certainty: 'moderate', sourceIds: ['source.akkad.leilan', 'source.akkad.isotopes'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.drought-limits', statement: 'Aridity may have harmed some northern places, but the evidence does not establish one sudden drought that ended Akkadian rule everywhere.', kind: 'interpretation', certainty: 'contested', sourceIds: ['source.akkad.weiss', 'source.akkad.isotopes'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.agade-quay', statement: 'A Sargon inscription says boats of Meluhha, Magan and Dilmun were tied up at the quay of Agade.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.sargon-retinue'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.trade-places', statement: 'Scholars identify Meluhha with the Indus civilization, Magan with present-day Oman and nearby areas, and Dilmun with Bahrain and the nearby Arabian shore.', kind: 'interpretation', certainty: 'high', sourceIds: ['source.akkad.possehl-meluhha'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.sea-to-sea', statement: 'Sargon’s inscription says the god Enlil gave him the land from the Upper Sea to the Lower Sea.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.sargon-inscription'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.bread-boast', statement: 'A Sargon inscription says 5,400 men ate bread before him daily.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.sargon-retinue'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.leilan-walls', statement: 'The Akkadian administrative building at Tell Leilan had walls up to 6.6 meters thick; its grain-processing rooms held ovens mostly 1 to 3 meters across, and plant residue from the work covered every floor.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.leilan'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.leilan-official', statement: 'The Akkadian conquest displaced Leilan’s local elite, and sealings show an Akkadian šabra official directing agricultural and construction projects.', kind: 'interpretation', certainty: 'moderate', sourceIds: ['source.akkad.leilan'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.barley-ration', statement: 'Akkadian administrative texts set two sila of barley, roughly two liters, as a laborer’s standard daily ration.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.leilan'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.leilan-schoolroom', statement: 'A schoolroom at Leilan held round tablets with a few practice signs in Old Akkadian script, perhaps used to train local officials.', kind: 'interpretation', certainty: 'moderate', sourceIds: ['source.akkad.leilan'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.leilan-unfinished', statement: 'The last Akkadian building project at Leilan was abandoned before completion, with basalt boulders left several meters from a partly built wall; by no later than about 2140 BCE Tell Leilan lay in ruins.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.leilan'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.urkesh-find', statement: 'In August 1999, on what was planned as the last day of work in that area of the Urkesh royal palace, excavators began finding the inscribed sealings; Tar’am-Agade’s small seal, about 3 cm high, had been rolled on clay closing a door in the palace of Urkesh’s Hurrian rulers.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.urkesh'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.taram-name', statement: 'The name Tar’am-Agade means “She loves Akkad”; the excavators read it as a political statement.', kind: 'interpretation', certainty: 'moderate', sourceIds: ['source.akkad.urkesh'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.stele-details', statement: 'The limestone stele is about 2 meters tall; its inscription names victories over the Lullubi, and it shows Akkadian soldiers on a wooded mountain with Naram-Sin in a horned helmet.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.louvre-stele', 'source.akkad.smarthistory-stele'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.horned-helmet', statement: 'In Akkadian art, a horned helmet was a sign of divinity.', kind: 'interpretation', certainty: 'high', sourceIds: ['source.akkad.smarthistory-stele'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.stele-booty', statement: 'In the twelfth century BCE the Elamite king Shutruk-Nahhunte took the stele from Sippar to Susa as war booty and had an inscription carved on its mountain saying so; excavators found it at Susa in 1898.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.louvre-stele', 'source.akkad.smarthistory-stele'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.curse-of-agade', statement: 'The Curse of Agade, a Sumerian poem known from Old Babylonian copies made centuries after Naram-Sin, blames Agade’s ruin on his attack on Enlil’s temple and describes grass growing on the city’s canal towpaths.', kind: 'later-tradition', certainty: 'high', sourceIds: ['source.akkad.curse-etcsl', 'source.akkad.curse-cdli'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.door-sealing', statement: 'Door sealings from the Urkesh palace were lumps of clay pressed against the door over a rope wound around a peg, with a seal rolled across the clay.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.urkesh-door-sealing'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.stele-term', statement: 'A stele is an upright stone monument or marker, often carved with writing or pictures in relief.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.smarthistory-stele'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.cylinder-seal-use', statement: 'Mesopotamian cylinder seals marked ownership or identity; they were pressed into clay closing jars, doors and baskets, or rolled onto clay tablets.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.met-seal-use'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.empire-term', statement: 'An empire is a group of countries or regions controlled by one ruler or one government.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.britannica-empire'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.mesopotamia-term', statement: 'Mesopotamia is the land between the Tigris and Euphrates rivers, now eastern Syria, southeastern Turkey and most of Iraq.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.britannica-mesopotamia'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.lullubi', statement: 'The Lullubi were a mountain people who lived in the eastern region of Mesopotamia.', kind: 'observation', certainty: 'moderate', sourceIds: ['source.akkad.smarthistory-stele'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.susa-location', statement: 'Susa, where Shutruk-Nahhunte took the stele, is in what is now Iran.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.smarthistory-stele'], reviewStatus: 'reviewed' },
  { id: 'claim.akkad.northern-sites', statement: 'Tell Leilan and Urkesh (Tell Mozan) lie close together on the Habur Plains of present-day northeastern Syria.', kind: 'observation', certainty: 'high', sourceIds: ['source.akkad.leilan', 'source.akkad.map-leilan', 'source.akkad.map-urkesh'], reviewStatus: 'reviewed' },
];

export const akkadPrompts: UnderstandingPrompt[] = [
  {
    id: 'prompt.akkad.who-ruled-urkesh', bestOptionId: 'option.akkad.urkesh-own-king', lessonId, kind: 'supported-selection', required: true,
    question: 'Akkad’s kings dealt with Urkesh differently from Leilan. Who still ruled Urkesh?',
    hint: 'Look back at “A princess at Urkesh”, and read its first few sentences slowly.',
    explanation: 'Urkesh kept its own kings. A princess from Akkad, the daughter of Naram-Sin, was inside the palace, perhaps as the king’s wife, but the city’s own king was still the ruler.',
    options: [
      { id: 'option.akkad.urkesh-own-king', label: 'The city’s own king.', feedback: 'Yes. Urkesh kept its own kings. Someone used the Akkadian princess’s seal inside the palace. That doesn’t make her the ruler.' },
      { id: 'option.akkad.urkesh-official', label: 'An official sent by Akkad.', feedback: 'That is what happened at Leilan. Look back at “A princess at Urkesh”: who did Urkesh keep?' },
      { id: 'option.akkad.urkesh-princess', label: 'The princess from Akkad.', feedback: 'Look again at the sealed doors in “A princess at Urkesh.” Does having a seal used in a palace mean ruling the city?' },
    ],
  },
  {
    id: 'prompt.akkad.new-city-choice', lessonId, kind: 'concise-explanation', required: true, minimumResponseLength: 20,
    question: 'You are Akkad’s king, and you have won a new city. Would you put your own official in charge, or leave its own king and send a princess to his palace? Give one reason from the lesson, in a sentence or two.',
    hint: 'Look back at the end of “A princess at Urkesh”, where each way has a cost. Try “I would ___ because___”',
    explanation: 'There is no single right answer; either choice is fine with a reason from the lesson. An official: Akkad’s own man gives the orders, as at Leilan, but Akkad has to feed the workers every day, and the city’s old rulers have lost their place. A princess: the city keeps its own king and Akkad does not have to run it, as at Urkesh, but the city’s own king still gives the orders. A good answer picks one way and names one of these reasons.',
  },
];

const sections: Lesson['sections'] = [
  {
    id: 'section.akkad.place-and-question', heading: 'Sargon’s kingdom of Akkad', purpose: 'Locate the lesson and make the distinction between conquering and governing concrete.',
    modules: [
      { id: 'module.akkad.opening-question', type: 'prose', claimIds: ['claim.akkad.agade-quay', 'claim.akkad.capital-location'], sourceIds: ['source.akkad.sargon-retinue', 'source.akkad.capital-review'], body: '[[Sargon]] ruled Akkad in what’s now Iraq. His scribes left us a picture in words of a busy port, with boats tied up at the docks after long sea journeys. Archaeologists still haven’t located those docks.\n\nBut travel north, to two cities called Leilan and Urkesh, and you can see what it meant to live under Akkad’s kings. Start with the people who had the power to seal a door.' },
      akkadLocatorVisual,
      { id: 'module.akkad.opening-context', type: 'prose', claimIds: ['claim.akkad.period', 'claim.akkad.capital-location', 'claim.akkad.winning-and-governing', 'claim.akkad.empire-term'], sourceIds: ['source.akkad.met-period', 'source.akkad.capital-review', 'source.akkad.sargon-inscription', 'source.akkad.leilan', 'source.akkad.britannica-empire'], body: 'Sargon and the kings after him won city after city, between about 2350 and 2150 BCE. When one ruler controls many lands and peoples, historians call it an [[empire]].\n\nWinning a city could take a single battle. Keeping it was the hard part.' },
      // Answered at the end of the lesson: “So what did it take to keep a city?”
      { id: 'guess.akkad.keep-a-won-city', type: 'guess', claimIds: ['claim.akkad.winning-and-governing'], sourceIds: ['source.akkad.sargon-inscription', 'source.akkad.leilan', 'source.akkad.urkesh'], question: 'A king’s army has won a city and gone home. What would the king need so the people there kept doing what he said?', sentenceStarter: 'A king would need', payoffModuleId: 'module.akkad.regional-change' },
    ],
  },
  {
    id: 'section.akkad.conquest-claims', heading: 'What Sargon’s records say', purpose: 'Attribute a royal account and distinguish a reported victory from durable control.',
    modules: [
      { id: 'module.akkad.sargon-claims', type: 'prose', claimIds: ['claim.akkad.conquest-claims', 'claim.akkad.bread-boast', 'claim.akkad.winning-and-governing'], sourceIds: ['source.akkad.sargon-inscription', 'source.akkad.sargon-retinue'], body: 'Copies of [[Sargon’s]] records survive, written down by his scribes. Sargon says he defeated old cities that had always had their own kings. He put his own men in charge of those cities, to run them for him. That was one way to keep a city: put your own people there.\n\nAnother record is about food: 5,400 men ate bread at his palace every day. Bread for 5,400 people meant grain grown, carried, ground and baked by someone, every day. Feeding the people who worked for him was part of keeping power too.\n\nThese records tell Sargon’s side of the story.' },
    ],
  },
  {
    id: 'section.akkad.naram-sin-stele', heading: 'A king’s victory stone', purpose: 'Show the king’s side of the story in stone: Naram-Sin carved as a god-like winner, before the cities show what keeping them took.',
    modules: [
      { id: 'module.akkad.stele-intro', type: 'prose', claimIds: ['claim.akkad.stele-term', 'claim.akkad.stele-image', 'claim.akkad.stele-details', 'claim.akkad.horned-helmet', 'claim.akkad.lullubi', 'claim.akkad.taram-sealings'], sourceIds: ['source.akkad.louvre-stele', 'source.akkad.smarthistory-stele'], body: 'Kings also had their wins carved in stone. Look closely at the carving below. It is a [[stele]], a tall carved stone. It was made for [[Naram-Sin]], a later king of Akkad, and it shows his win over people who lived in the mountains. His soldiers climb a wooded mountain. Below them, their enemies fall, flee or lie beneath the king’s feet. Above them all stands Naram-Sin, larger than anyone else, wearing a horned helmet. In Akkad’s art, a horned helmet showed that someone was a god.' },
      akkadSteleVisual,
      { id: 'module.akkad.stele-limits', type: 'prose', claimIds: ['claim.akkad.stele-image', 'claim.akkad.horned-helmet', 'claim.akkad.winning-and-governing'], sourceIds: ['source.akkad.louvre-stele', 'source.akkad.smarthistory-stele', 'source.akkad.sargon-inscription'], body: 'The carving shows Naram-Sin as more than a man: anyone who stood before the stone saw a king who looked like a god. The people he beat lie beneath his feet.\n\nThe stone shows a king winning a battle. Like Sargon’s records, it is the king’s side of the story. The cities themselves show what keeping them really took.' },
    ],
  },
  {
    id: 'section.akkad.leilan-administration', heading: 'An official at Leilan', purpose: 'Show administrative buildings, grain and records as continued work behind distant rule.',
    modules: [
      { id: 'module.akkad.leilan', type: 'prose', claimIds: ['claim.akkad.leilan-administration', 'claim.akkad.leilan-official', 'claim.akkad.leilan-walls', 'claim.akkad.barley-ration', 'claim.akkad.leilan-work', 'claim.akkad.cylinder-seal-use', 'claim.akkad.door-sealing'], sourceIds: ['source.akkad.leilan', 'source.akkad.met-seal-use', 'source.akkad.urkesh-door-sealing'], body: 'Far to the north, the city of [[Leilan]] shows what keeping a city took. After Akkad conquered Leilan, the city’s own ruling families were pushed aside. Officials in Akkad’s time each had a seal, a small carved stone shaped like a tube, which left its picture when it was rolled across wet clay. Jars and doors were tied shut. A lump of wet clay was pressed over the tie, and an official rolled his seal across it. Nobody could open them without breaking the clay. At Leilan, archaeologists found lumps of clay marked with the seal of an official sent by Akkad. A seal tells us who could close a door. To work out what the official managed, look behind the doors of the huge, thick-walled building where he worked.\n\nMuch of the work inside was about grain. Room after room held ovens, many of them 1 to 3 meters across, used so heavily that leftover bits of plants covered every floor. Records from Akkad’s time say each worker got about two liters of barley, a grain, every day, about as much as fills a large water bottle. That is a lot of barley to grow and bake, every single day, which is why the official needed a building like this.\n\nAt Leilan, then, keeping the city took two things: Akkad’s own official in charge, and food for the workers every single day.' },
      { id: 'module.akkad.leilan-work', type: 'knowledge', eyebrow: 'Who did the work', title: 'Who did the work', body: 'Keeping Leilan took work every day from many people.', claimIds: ['claim.akkad.leilan-work', 'claim.akkad.leilan-walls', 'claim.akkad.leilan-official'], sourceIds: ['source.akkad.leilan'], items: [
        { label: 'Grow and bring grain', detail: 'Farmers raised the barley, and someone carried it in.' },
        { label: 'Turn grain into food', detail: 'Rooms of large ovens turned it into food, day after day.' },
        { label: 'Keep records', detail: 'Scribes wrote on clay tablets. Officials marked clay on jars and doors with their seals to show who had closed them.' },
      ] },
    ],
  },
  {
    id: 'section.akkad.urkesh-ties', heading: 'A princess at Urkesh', purpose: 'Use a named woman and local sealings to compare forms of imperial presence.',
    modules: [
      { id: 'module.akkad.urkesh', type: 'prose', claimIds: ['claim.akkad.northern-sites', 'claim.akkad.urkesh-find', 'claim.akkad.taram-sealings', 'claim.akkad.door-sealing'], sourceIds: ['source.akkad.urkesh', 'source.akkad.leilan', 'source.akkad.map-leilan', 'source.akkad.map-urkesh', 'source.akkad.urkesh-door-sealing'], body: 'Not far from Leilan, Akkad’s kings dealt with the city of [[Urkesh]] in a different way. Urkesh kept its own kings. But clay from their palace carries the seal of a princess from Akkad, the daughter of [[Naram-Sin]], the king on the victory stone.\n\nAt Urkesh too, palace doors were tied shut with a rope and sealed with a lump of clay. Archaeologists found lumps of that clay rolled with the princess’s [[seal|term.akkad.cylinder-seal]]. So the princess, or someone working for her, was at work inside the palace, close to its king.' },
      akkadSealExampleVisual,
      { id: 'module.akkad.urkesh-limits', type: 'prose', claimIds: ['claim.akkad.taram-sealings', 'claim.akkad.urkesh-relationship', 'claim.akkad.leilan-official', 'claim.akkad.barley-ration', 'claim.akkad.leilan-work'], sourceIds: ['source.akkad.urkesh', 'source.akkad.leilan'], body: 'Why was she there? The archaeologists who dug there think she married the king of Urkesh, joining the two royal families. Or she may have been a priestess. We know Urkesh kept its own king and that her seal was used in his palace. Her job there is still a puzzle.\n\nSo Akkad’s kings dealt with different cities in different ways, and each way had a cost. At Leilan, Akkad’s own man gave the orders, but Akkad had to feed the workers every single day, and the city’s old ruling families had lost their place. At Urkesh, the people kept their own king, and Akkad did not have to send a man to run the city. But that king, not Akkad, still gave the orders.' },
    ],
  },
  {
    id: 'section.akkad.regional-change', heading: 'How Akkad’s power ended', purpose: 'Show that Akkadian power came apart in different ways in different places, and how people later remembered its fall.',
    modules: [
      { id: 'module.akkad.regional-change', type: 'prose', claimIds: ['claim.akkad.leilan-unfinished', 'claim.akkad.uneven-change', 'claim.akkad.drought-limits', 'claim.akkad.curse-of-agade', 'claim.akkad.winning-and-governing', 'claim.akkad.capital-location'], sourceIds: ['source.akkad.leilan', 'source.akkad.weiss', 'source.akkad.isotopes', 'source.akkad.curse-etcsl', 'source.akkad.curse-cdli', 'source.akkad.capital-review'], body: 'Akkad’s power did not last. At [[Leilan]], the last building project, a large building on stone foundations, was never finished. Archaeologists found big stone blocks lying a few meters from a half-built wall, where the builders had left them. The work had stopped partway. By about 2140 BCE, Leilan lay in ruins.\n\nWhy? Some researchers blame dry weather that ruined farms that depended on rain, and without grain there was no food for the workers. But in some towns nearby, people kept living and eating much as before in those same years. So dry weather was probably only part of the answer.\n\nPeople in later centuries told their own story about why Akkad fell. Scribes copied a poem about a curse on Akkad’s capital. In it, [[Naram-Sin]] attacks a great temple, and the angry gods curse his city. Grass grows long on the paths beside its canals, a sign that the city is empty. The poem was written long after his time, so it shows how people remembered Akkad’s fall: as the gods punishing a king.\n\nSo what did it take to keep a city? At Leilan, an official could seal a door. At Urkesh, the local king stayed on his throne and someone used an Akkadian princess’s seal in the palace. Neither arrangement appears on the victory carving. Neither does the work of feeding everybody tomorrow.' },
    ],
  },
  {
    id: 'section.akkad.understanding', heading: 'What it took to keep a city', purpose: 'Use local evidence and explain what ruling at distance required.',
    modules: [
      { id: 'module.akkad.local-check', type: 'prompt', promptId: 'prompt.akkad.who-ruled-urkesh', claimIds: ['claim.akkad.leilan-official', 'claim.akkad.urkesh-find', 'claim.akkad.taram-sealings', 'claim.akkad.urkesh-relationship'], sourceIds: ['source.akkad.leilan', 'source.akkad.urkesh'] },
      { id: 'module.akkad.holding-check', type: 'prompt', promptId: 'prompt.akkad.new-city-choice', claimIds: ['claim.akkad.winning-and-governing', 'claim.akkad.leilan-official', 'claim.akkad.barley-ration', 'claim.akkad.urkesh-find', 'claim.akkad.urkesh-relationship'], sourceIds: ['source.akkad.sargon-inscription', 'source.akkad.leilan', 'source.akkad.urkesh'] },
    ],
  },
];

const placeSection = 'section.akkad.place-and-question';
const claimsSection = 'section.akkad.conquest-claims';
const leilanSection = 'section.akkad.leilan-administration';
const urkeshSection = 'section.akkad.urkesh-ties';
const steleSection = 'section.akkad.naram-sin-stele';

export const akkadTerms: NonNullable<Lesson['terms']> = [
  { id: 'term.akkad.sargon', label: 'Sargon', aliases: ['Sargon’s'], kind: 'person', featured: true, primarySectionId: claimsSection,
    gloss: 'King of Akkad who conquered many cities',
    definition: 'King of Akkad. Records written down by his scribes say that he beat old cities and put his own men in charge of them.',
    claimIds: ['claim.akkad.conquest-claims'], sourceIds: ['source.akkad.sargon-inscription'] },
  { id: 'term.akkad.naram-sin', label: 'Naram-Sin', aliases: ['Naram-Sin’s'], kind: 'person', featured: true, primarySectionId: steleSection,
    gloss: 'A later king of Akkad, shown on the stele',
    definition: 'A later king of Akkad. His victory stele shows him in a horned helmet, which marked someone as a god, and his daughter’s seal turns up at Urkesh.',
    claimIds: ['claim.akkad.stele-details', 'claim.akkad.horned-helmet', 'claim.akkad.taram-sealings'], sourceIds: ['source.akkad.louvre-stele', 'source.akkad.smarthistory-stele', 'source.akkad.urkesh'] },
  { id: 'term.akkad.tell-leilan', label: 'Leilan', kind: 'place', featured: true, primarySectionId: leilanSection,
    gloss: 'Northern city where Akkad’s official took charge',
    definition: 'An ancient city, also called Tell Leilan, in present-day northeastern Syria. When Akkad ruled it, it had a thick-walled building full of ovens, sealings and tablets.',
    claimIds: ['claim.akkad.northern-sites', 'claim.akkad.leilan-administration', 'claim.akkad.leilan-walls'], sourceIds: ['source.akkad.leilan', 'source.akkad.map-leilan'] },
  { id: 'term.akkad.urkesh', label: 'Urkesh', kind: 'place', featured: true, primarySectionId: urkeshSection,
    gloss: 'Northern city that kept its own rulers',
    definition: 'An ancient city near Leilan that kept its own kings. Clay found in its palace was marked with the seal of a princess from Akkad.',
    claimIds: ['claim.akkad.northern-sites', 'claim.akkad.urkesh-find', 'claim.akkad.taram-sealings'], sourceIds: ['source.akkad.urkesh', 'source.akkad.map-urkesh'] },
  { id: 'term.akkad.empire', label: 'empire', kind: 'word', featured: true, primarySectionId: placeSection,
    gloss: 'Many lands ruled by one ruler or government',
    definition: 'A group of lands or peoples controlled by one ruler or one government.',
    claimIds: ['claim.akkad.empire-term'], sourceIds: ['source.akkad.britannica-empire'] },
  { id: 'term.akkad.stele', label: 'stele', kind: 'word', featured: true, primarySectionId: steleSection,
    gloss: 'A tall carved stone set up to be seen',
    definition: 'A tall stone slab set upright, often carved with writing or pictures. Naram-Sin’s stele shows him winning a battle.',
    claimIds: ['claim.akkad.stele-term', 'claim.akkad.stele-image'], sourceIds: ['source.akkad.smarthistory-stele', 'source.akkad.louvre-stele'] },
  { id: 'term.akkad.cylinder-seal', label: 'cylinder seal', kind: 'word', primarySectionId: urkeshSection,
    definition: 'A small carved stone cylinder. People rolled it across wet clay on jars, doors or tablets, and the picture it left showed whose seal it was.',
    claimIds: ['claim.akkad.cylinder-seal-use'], sourceIds: ['source.akkad.met-seal-use'] },
];

export const akkadLesson: Lesson = {
  id: lessonId, legacyAliases: [], status: 'published',
  title: 'Akkad and the Problem of Empire', masthead: 'c. 2350–2150 BCE', place: 'Mesopotamia · present-day Iraq and neighboring regions',
  chronology: { startYear: -2350, endYear: -2150, display: 'c. 2350–2150 BCE', approximate: true },
  heroMediaId: 'media.early-world.scene-18', heroLabel: 'Historical reconstruction',
  heroCaption: 'Excavators found ovens and plant remains. The worker and the look of the room are imagined.',
  orientationPlacement: 'after-opening',
  significance: 'Sargon’s scribes said ships from distant lands tied up at his capital. Today we can’t even find the city. So where would you look for his empire?',
  learningOutcome: 'You explored why winning cities and governing them are different, and how local evidence can test a ruler’s claim.',
  orientationMapModuleId: 'module.akkad.locator',
  sectionIdsRequired: sections.map((section) => section.id), sections,
  claimIds: akkadClaims.map((claim) => claim.id), sourceIds: akkadSources.map((source) => source.id), mediaIds: ['media.early-world.scene-18', ...akkadMedia.map((media) => media.id)], promptIds: akkadPrompts.map((prompt) => prompt.id),
  terms: akkadTerms,
};

const openingScene: import('../../src/domains/contracts').MediaAsset = {
  id: 'media.early-world.scene-18', locator: sceneLocator('media.early-world.scene-18'),
  alt: 'A worker carries a basket of grain beside a glowing oven. More grain lies scattered underfoot.',
  depictionMode: 'evidence-based-reconstruction', depictionLabel: 'One of Akkad’s conquered cities · Leilan',
  sourceIds: ["source.akkad.leilan"], rightsLabel: 'Chronos · AI-assisted historical illustration',
  reviewStatus: 'approved', visualBriefRef: 'docs/research/early-world-revision.md#scene-18',
};

export const akkadContent: AuthoredContentModule = { sources: akkadSources, claims: akkadClaims, media: [...akkadMedia, openingScene], lessons: [akkadLesson], prompts: akkadPrompts };
