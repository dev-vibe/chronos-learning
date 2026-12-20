import type { Claim, Lesson, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';
import { shangFigure, shangHairpins, shangJade, shangLocator, shangMedia, shangMediaSources, shangOwl, shangOwlCard, shangShell } from './shang-media';

const lessonId = 'lesson.china.shang-bronze-and-writing';

function source(id: string, title: string, publisher: string, url: string): Source {
  return {
    id, title, publisher, url, accessedOn: '2026-12-12', reviewStatus: 'reviewed',
    licenseOrUse: 'Research and original paraphrase only. No reproduction of photographs or translations.',
  };
}

const sources: Source[] = [
  {
    id: 'source.shang.owl-measurements', title: '四海同春｜专家解读：翼伴灵蛇的青铜鸮尊',
    publisher: 'National Museum of China', url: 'https://www.chnmuseum.cn/zx/gbxw/202501/t20250121_270932.shtml',
    accessedOn: '2026-12-15', reviewStatus: 'reviewed', licenseOrUse: 'Object measurements and construction details only.',
  },
  source('source.shang.henan', '妇好鸮尊 (Fu Hao’s owl-shaped wine vessel)', 'Henan Museum', 'https://www.chnmus.net/ch/collection/treasure/details.html?id=508163196212274341'),
  source('source.shang.nmc', '“妇好”青铜鸮尊 (Bronze owl vessel bearing Fu Hao’s name)', 'National Museum of China', 'https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250872.shtml'),
  source('source.shang.yinxu', 'Yin Xu, World Heritage nomination 1114', 'China, via UNESCO World Heritage Centre', 'https://whc.unesco.org/uploads/nominations/1114.pdf'),
  source('source.shang.ping', 'Inscribed Plastron Ping 0247, R041287', 'Museum of the Institute of History and Philology, Academia Sinica', 'https://museum.sinica.edu.tw/en/collection/32/item/643/'),
  source('source.shang.eno', 'Glossed Texts for the Study of Shang Dynasty Oracle Bone Inscriptions, introductory texts 4 and 8–9', 'Robert Eno, Indiana University', 'https://hdl.handle.net/2022/29543'),
  source('source.shang.h3', 'The Oracle Bone Inscriptions from Huayuanzhuang East', 'Adam C. Schwartz, De Gruyter', 'https://doi.org/10.1515/9781501505294'),
  source('source.shang.anyang', 'Anyang: China’s Ancient City of Kings', 'Smithsonian National Museum of Asian Art', 'https://asia.si.edu/whats-on/exhibitions/anyang-chinas-ancient-city-of-kings/'),
  source('source.shang.jing', 'Urban Neighborhoods: Social and Spatial Organization of the Great Shang Settlement', 'Zhichun Jing, Columbia Early China Seminar', 'https://tangcenter-columbia.org/wp-content/uploads/2016/01/Jing-2016-Urban-Neighborhoods-at-Great-Shang-Settlement-Columbia-Early-China-Seminar.pdf'),
  source('source.shang.campbell', 'The Shang Economy', 'Rod Campbell, Cambridge University Press', 'https://doi.org/10.1017/9781009285230'),
  source('source.shang.li', 'New discoveries at the Sanxingdui Bronze Age site in south-west China', 'Yingfu Li, Tian Qiu, Jianbo Guo and Yuniu Li, Antiquity', 'https://www.cambridge.org/core/journals/antiquity/article/new-discoveries-at-the-sanxingdui-bronze-age-site-in-southwest-china/D96494368471CF7CBA817690CDCA5A75'),
  source('source.shang.liu', 'Radiocarbon Dating of Oracle Bones of Late Shang Period in Ancient China', 'Kexin Liu et al., Radiocarbon', 'https://doi.org/10.1017/RDC.2020.90'),
  source('source.shang.dematte', 'The Origins of Chinese Writing', 'Paola Demattè, Oxford University Press', 'https://academic.oup.com/book/58672/chapter/485387630'),
  source('source.shang.chaffin', 'War and Sacrifice: The Tomb of Fu Hao', 'Cortney E. Chaffin, Smarthistory', 'https://smarthistory.org/tomb-of-fu-hao/'),
  source('source.shang.ban', '“王为般卜”刻辞龟甲 (The king divines for Ban)', 'National Museum of China', 'https://www.chnmuseum.cn/zp/zpml/kgfjp/202108/t20210802_250929.shtml'),
  {
    ...source('source.shang.kilns', 'The excavation of the pottery workshop site at Liujiazhuang Locus North of Yinxu in Anyang City, Henan',
      'Anyang Archaeological Team, Institute of Archaeology, Chinese Academy of Social Sciences · Chinese Archaeology 14', 'https://doi.org/10.1515/char-2014-0012'),
    accessedOn: '2026-12-15',
  },
  {
    ...source('source.shang.bone-work', 'Consumption, exchange and production at the Great Settlement Shang: bone-working at Tiesanlu, Anyang',
      'Roderick B. Campbell, Zhipeng Li, Yuling He and Yuan Jing · Antiquity 85', 'https://doi.org/10.1017/S0003598X00062050'),
    accessedOn: '2026-12-15',
  },
  ...shangMediaSources,
];

function claim(id: string, statement: string, kind: Claim['kind'], sourceIds: string[], certainty: Claim['certainty'] = 'high'): Claim {
  return { id, statement, kind, sourceIds, certainty, reviewStatus: 'reviewed' };
}

const period = claim('claim.shang.period', 'The Shang ruled in northern China c. 1600–1046 BCE. Around 1200 BCE their capital was at Anyang on the Huan River.', 'interpretation',
  ['source.shang.campbell', 'source.shang.yinxu', 'source.shang.liu', 'source.shang.anyang']);
const owls = claim('claim.shang.owls', 'Two bronze owl vessels from the 1976 excavation have the name Fu Hao inside. The National Museum example has a lid behind its head and a smaller owl on its tail.', 'observation',
  ['source.shang.nmc', 'source.shang.henan']);
const owlWeight = claim('claim.shang.owl-weight', 'The National Museum of China’s hollow owl wine vessel weighs 16.7 kg (about 37 lb) empty.', 'observation',
  ['source.shang.owl-measurements']);
const identification = claim('claim.shang.identification', 'The burial context and names on bronzes link the tomb to Fu Hao, a wife of King Wu Ding already known from divination records.', 'interpretation',
  ['source.shang.yinxu', 'source.shang.h3', 'source.shang.ping', 'source.shang.chaffin'], 'moderate');
const bronze = claim('claim.shang.bronze', 'Skilled workers in large workshops made bronze vessels at Anyang using copper, tin and sometimes lead.', 'observation',
  ['source.shang.anyang', 'source.shang.campbell']);
const offerings = claim('claim.shang.offerings', 'Elite families offered food and drink to their ancestors in bronze vessels.', 'interpretation',
  ['source.shang.anyang', 'source.shang.eno', 'source.shang.jing']);
const authority = claim('claim.shang.authority', 'Shang kings believed royal ancestors could bring help or harm. Presiding over offerings and seeking guidance was part of kingship.', 'interpretation',
  ['source.shang.jing', 'source.shang.eno']);
const cracks = claim('claim.shang.cracks', 'Diviners heated turtle shells or cattle shoulder blades to make cracks. Kings interpreted cracks and scribes sometimes added outcomes to the record.', 'observation',
  ['source.shang.chaffin', 'source.shang.eno', 'source.shang.h3']);
const script = claim('claim.shang.script', 'The late Shang records from Anyang are among the earliest readable Chinese texts.', 'interpretation',
  ['source.shang.dematte', 'source.shang.anyang']);
const birth = claim('claim.shang.birth', 'The inquiry on turtle shell Ping 0247 concerns Fu Hao giving birth.', 'observation', ['source.shang.ping']);
const shell = claim('claim.shang.shell', 'The king’s inquiry on Heji 4264r concerns possible misfortune for a nobleman. Numbers record repeated divinations.', 'observation', ['source.shang.ban']);
const weather = claim('claim.shang.weather', 'In one record about offering wine, the king warned of possible thunder. The account reports rain early on the day of the offering.', 'observation', ['source.shang.eno']);
const service = claim('claim.shang.service', 'Fu Hao led royal ceremonies and commanded soldiers.', 'interpretation',
  ['source.shang.henan', 'source.shang.chaffin', 'source.shang.eno']);
const decision = claim('claim.shang.decision', 'One divination considers Fu Hao joining another leader in a campaign. A different one concerns ancestral support in war.', 'observation', ['source.shang.eno']);
const burial = claim('claim.shang.burial', 'Excavators counted 468 bronze objects in the tomb and identified sixteen people buried there as sacrificial victims.', 'interpretation',
  ['source.shang.yinxu', 'source.shang.henan', 'source.shang.chaffin']);
const figure = claim('claim.shang.figure', 'At Sanxingdui in southwest China, Pit 3 contained a kneeling bronze figure with a vessel on its head.', 'observation', ['source.shang.li']);
const regions = claim('claim.shang.regions', 'Distinct centers of bronze working in ancient China made different forms of ceremonial objects.', 'interpretation',
  ['source.shang.li', 'source.shang.anyang', 'source.shang.campbell']);

const pots = claim('claim.shang.pots', 'A pottery workshop in southern Anyang near roads and canals had 24 excavated kilns. Its products included gray clay bowls, basins and steamers.', 'observation',
  ['source.shang.neighborhood', 'source.shang.kilns', 'source.shang.jing']);
const clothing = claim('claim.shang.clothing', 'A seven-centimeter jade figure from Fu Hao’s tomb wears a long robe and a wide sash. A short braid is described at the nape. The carving shows one portrayal.', 'observation',
  ['source.shang.jade-study', 'source.shang.jade-photo']);
const pins = claim('claim.shang.pins', 'Workers at Anyang made pins from animal bone. Surviving Shang hairpins include carved animal shapes and birds. The pictured set has no specific workshop attribution here.', 'observation',
  ['source.shang.bone-work', 'source.shang.pin-record', 'source.shang.pin-photo']);

const claims = [period, pots, clothing, pins, owls, owlWeight, identification, bronze, offerings, authority, cracks, script, birth, shell, weather, service, decision, burial, figure, regions];

function support(...items: Claim[]) {
  return {
    claimIds: items.map(item => item.id),
    sourceIds: [...new Set(items.flatMap(item => item.sourceIds))],
  };
}

const ancestorsCheck: UnderstandingPrompt = {
  id: 'prompt.shang.ancestors', lessonId, kind: 'supported-selection', required: true,
  question: 'How did Shang kings believe their ancestors could help the kingdom during a war?',
  bestOptionId: 'option.shang.fortune',
  options: [
    { id: 'option.shang.command', label: 'By leading the king’s soldiers into battle.', feedback: 'Look back at “Fu Hao led ceremonies and soldiers”. Who commanded soldiers in battle?' },
    { id: 'option.shang.records', label: 'By studying the cracks and predicting what would happen.', feedback: 'Look back at “What the king predicted”. Who studied the shape of a crack?' },
    { id: 'option.shang.fortune', label: 'By keeping the people of the kingdom safe from harm.', feedback: 'Yes, the king believed his dead relatives could keep disaster away from his people.' },
  ],
  hint: 'Look back at “Fu Hao led ceremonies and soldiers”. What did the king ask his dead relatives to do?',
  explanation: 'The king believed his ancestors could bring good luck or disaster. He asked for their help when his people faced danger.',
};

const recordQuestion: UnderstandingPrompt = {
  id: 'prompt.shang.museum-visitor', lessonId, kind: 'concise-explanation', required: true, minimumResponseLength: 20,
  question: 'Which detail would you show a museum visitor, the king’s warning about thunder or the scribe’s note about rain? Choose one. In one or two sentences, explain what it shows about how the Shang used oracle bones.',
  hint: 'Reread “What the king predicted”. Choose either the king’s prediction or the scribe’s later note. Try “I’d pick ___ because it shows visitors how ___.”',
  explanation: 'Either choice works. The warning preserves what the king thought might happen when people offered wine to an ancestor. The rain report preserves what people actually noticed that morning. Look for a reason tied to the record, not a verdict on whether the king was right.',
};

const sections: Lesson['sections'] = [
  {
    id: 'section.shang.owls', heading: 'Fu Hao’s bronze owls',
    purpose: 'Connect a name found inside a vessel to the family that ruled the Shang kingdom.',
    modules: [
      {
        id: 'module.shang.owls', type: 'prose', ...support(owls, owlWeight, identification, period, authority, offerings, bronze, script, cracks),
        body: 'The owl in the photograph weighs nearly 37 pounds. That’s before you pour in the wine.\n\nIn 1976, archaeologists digging in northern China found this owl and its twin in a tomb, an ancient grave. Both were hollow jars made of a metal called [[bronze]]. Inside each jar was a name.\n\n[[Fu Hao]]. The same name appears in questions carved into turtle shells.\n\nFu Hao lived around 1200 BCE, about 3,200 years ago. She was married to the ruler of the Shang kingdom. Her name turned up on so many objects in the tomb that archaeologists believe she was buried there.\n\nThe royal family used jars like these to offer wine to relatives who had died.\n\nThe king believed those relatives could still protect his people. Suppose he wanted to know whether they’d help in a war. How could he get an answer?',
      },
      shangOwl,
    ],
  },
  {
    id: 'section.shang.anyang', heading: 'Life in Anyang',
    purpose: 'Picture people in the Shang capital through the things they made, wore and used at meals.',
    modules: [
      {
        id: 'module.shang.city', type: 'prose', ...support(period, pots, clothing, identification),
        body: 'In the painting at the top, two people carry baskets of pots through [[Anyang]], the city where the Shang king ruled. On the south side of the city, archaeologists found roads, channels people dug for water and a pottery workshop with 24 kilns. A kiln is an oven hot enough to turn soft clay into hard pottery.\n\nThe potters made gray bowls for serving food and even pots for steaming it. What did people wear in Fu Hao’s time? A little statue from her tomb shows us one outfit. The whole statue fits in your palm.',
      },
      shangJade,
      {
        id: 'module.shang.pin-makers', type: 'prose', ...support(pins),
        body: 'People could hold their hair in place with a pin. In the workshops of Anyang, carvers made pins from the bones of animals such as cattle and deer.',
      },
      shangHairpins,
    ],
  },
  {
    id: 'section.shang.offerings', heading: 'Food and drink for ancestors',
    purpose: 'Explain why a ceremony drew on the skilled work of a city.',
    modules: [
      {
        id: 'module.shang.workshops', type: 'prose', ...support(period, pots, bronze, owls, offerings, authority),
        body: 'From the bird on a hairpin, go back to the bronze owl. Who was the wine for?\n\nAt family ceremonies, the Shang king set out food and wine for his [[ancestors]]. These were relatives who had lived before him, like his grandparents and great-grandparents. Some had been kings themselves. He believed they could still bring good luck or disaster to the people he ruled.\n\nWealthy families put the wine in special bronze jars like Fu Hao’s owls. The king asked his ancestors to protect his people.\n\nIt took a team to make one of those jars. In large workshops at Anyang, skilled workers melted copper and tin together to make bronze. On one of Fu Hao’s jars, they even shaped a tiny owl on the big owl’s tail.',
      },
      shangLocator,
    ],
  },
  {
    id: 'section.shang.regions', heading: 'Bronze in another city',
    purpose: 'Compare two cities’ uses of bronze jars and introduce the question of what the writing at Anyang adds.',
    modules: [
      {
        id: 'module.shang.figure', type: 'prose', ...support(figure, regions, offerings, owls, script, weather),
        body: 'Far to the southwest of Anyang, in a city called [[Sanxingdui]], bronze workers also made jars for ceremonies. Look at the photograph below. Where’s the jar?\n\nAt Sanxingdui, the kneeling bronze figure carries the jar on its head. At Anyang, the owl itself is the jar.\n\nThe jars show us what people made for ceremonies in each city. At Anyang, people carved words into shells and bones. That’s how we know what the king said before he offered wine.',
      },
      shangFigure,
    ],
  },
  {
    id: 'section.shang.records', heading: 'What the king predicted',
    purpose: 'Separate a royal reading from the later report on the same record.',
    modules: [
      {
        id: 'module.shang.shell', type: 'prose', ...support(cracks, script, weather, offerings),
        body: 'The Shang king planned to offer wine to an ancestor. What would happen on the day of the ceremony? To find out, he studied a crack.\n\nTo make a crack, a trained worker heated one spot on a turtle shell or on a wide, flat bone from a cow’s shoulder. As the king studied the shape of the crack, he would say what he thought it meant. A scribe, someone whose job was to write, carved words into the shell or bone to record what the king said.\n\nWe call these shells and bones [[oracle bones]]. They hold some of the earliest Chinese writing we can still read. In the record about the wine offering, the king warned that there might be thunder.\n\nSometimes a scribe came back to add what happened later. In this case the scribe recorded rain early on the morning of the ceremony.\n\nDid the king get the forecast right? Rain and thunder can come together. But the note never says whether anyone heard thunder.',
      },
      shangShell,
    ],
  },
  {
    id: 'section.shang.leadership', heading: 'Fu Hao led ceremonies and soldiers',
    purpose: 'Show how the royal family shared responsibilities for worship and war, and acknowledge the cost of royal burial.',
    modules: [
      {
        id: 'module.shang.decisions', type: 'prose', ...support(service, decision, authority, burial, identification, cracks, owls, offerings),
        body: 'One question on an oracle bone brings us back to the name inside the owls. Should Fu Hao go to war alongside another leader?\n\nThe question doesn’t tell us whether she went that time. Other oracle bones tell us that Fu Hao commanded soldiers in battle. She also led some of the royal ceremonies herself.\n\nBefore going to war, the royal family looked for signs in cracks just as they did before a wine offering.\n\nAnother oracle bone asks whether the king’s ancestors would help keep disaster away during a war. The king could ask his wife to lead his soldiers. He could ask his dead relatives to protect his people. For a Shang king, leading a family ceremony was part of running a kingdom.\n\nThe two owls take us back to one more royal ceremony, Fu Hao’s funeral. Archaeologists counted 468 bronze objects in her tomb, including the pair of wine jars.\n\nThey also found the remains of 16 people buried with her. Archaeologists believe those people were killed as part of the funeral, a practice called human sacrifice.\n\nWe followed Fu Hao’s name from her jars to the king’s questions. Whose side of life in the royal household would you want to hear next?',
      },
    ],
  },
  {
    id: 'section.shang.questions', heading: 'Questions about Shang kings',
    purpose: 'Explain a royal decision and choose what to preserve from a record.',
    modules: [
      { id: 'module.shang.ancestors', type: 'prompt', promptId: ancestorsCheck.id, ...support(authority, decision, cracks, service) },
      { id: 'module.shang.keep-a-line', type: 'prompt', promptId: recordQuestion.id, ...support(weather, cracks, offerings) },
    ],
  },
];

const lesson: Lesson = {
  id: lessonId, status: 'published', legacyAliases: [],
  title: 'Shang Power, Bronze, and Oracle Bones',
  masthead: 'About 3,200 years ago', place: 'East Asia · Northern China',
  chronology: { startYear: -1600, endYear: -1046, display: 'Shang kingdom, about 1600–1046 BCE', approximate: true },
  orientationPlacement: 'after-opening',
  significance: 'A woman’s name appears inside two bronze owls and in a question about going to war. What did she have to do with both?',
  learningOutcome: 'You explained why Shang kings turned to their ancestors and chose what you would keep from one of their records.',
  sections, sectionIdsRequired: sections.map(section => section.id),
  claimIds: claims.map(item => item.id), sourceIds: sources.map(item => item.id),
  heroMediaId: 'media.shang.sunrise', heroLabel: 'Historical reconstruction',
  heroCaption: 'Look for the baskets of pots. Archaeologists found roads, canals and pottery workshops here. The artist imagined the people and this morning’s journey.',
  mediaIds: shangMedia.map(item => item.id), orientationMapModuleId: shangLocator.id,
  promptIds: [ancestorsCheck.id, recordQuestion.id],
  terms: [
    { id: 'term.shang.fu-hao', label: 'Fu Hao', kind: 'person', featured: true, primarySectionId: 'section.shang.owls',
      gloss: 'A Shang king’s wife named on two bronze jars',
      definition: 'A wife of the Shang king. Her name appears on bronze jars and in records carved on turtle shells.', ...support(identification, owls, birth, service) },
    { id: 'term.shang.anyang', label: 'Anyang', kind: 'place', primarySectionId: 'section.shang.anyang',
      definition: 'The last capital of the Shang kingdom, in northern China.', ...support(period) },
    { id: 'term.shang.bronze', label: 'bronze', kind: 'word', primarySectionId: 'section.shang.owls',
      definition: 'A metal made by mixing copper with other metals such as tin.', ...support(bronze) },
    { id: 'term.shang.ancestors', label: 'ancestors', kind: 'word', featured: true, primarySectionId: 'section.shang.offerings',
      gloss: 'Family members like grandparents and great-grandparents',
      definition: 'Earlier generations of your family, such as your grandparents and their grandparents. Shang kings made offerings to ancestors who had died.', ...support(offerings, authority) },
    { id: 'term.shang.oracle-bones', label: 'oracle bones', kind: 'thing', featured: true, primarySectionId: 'section.shang.records',
      gloss: 'Bones and shells people studied for signs of the future',
      definition: 'Animal bones and turtle shells that people heated to make cracks. They read the cracks as signs of what might happen.', ...support(cracks) },
    { id: 'term.shang.sanxingdui', label: 'Sanxingdui', kind: 'place', primarySectionId: 'section.shang.regions',
      definition: 'An ancient city in southwest China where people made bronze figures and jars for ceremonies.', ...support(figure, regions) },
  ],
};

export const shangContent: AuthoredContentModule = {
  sources, claims, lessons: [lesson], prompts: [ancestorsCheck, recordQuestion], media: shangMedia, cards: [shangOwlCard],
};
