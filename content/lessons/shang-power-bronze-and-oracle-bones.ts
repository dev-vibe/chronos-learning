import type { Claim, Lesson, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';
import { shangFigure, shangLocator, shangMedia, shangMediaSources, shangOwl, shangOwlCard, shangShell } from './shang-media';

const lessonId = 'lesson.china.shang-bronze-and-writing';

function source(id: string, title: string, publisher: string, url: string): Source {
  return {
    id, title, publisher, url, accessedOn: '2026-12-12', reviewStatus: 'reviewed',
    licenseOrUse: 'Research and original paraphrase only. No reproduction of photographs or translations.',
  };
}

const sources: Source[] = [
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
  ...shangMediaSources,
];

function claim(id: string, statement: string, kind: Claim['kind'], sourceIds: string[], certainty: Claim['certainty'] = 'high'): Claim {
  return { id, statement, kind, sourceIds, certainty, reviewStatus: 'reviewed' };
}

const period = claim('claim.shang.period', 'The Shang ruled in northern China c. 1600–1046 BCE. Around 1200 BCE their capital was at Anyang on the Huan River.', 'interpretation',
  ['source.shang.campbell', 'source.shang.yinxu', 'source.shang.liu', 'source.shang.anyang']);
const owls = claim('claim.shang.owls', 'Two bronze owl vessels from the 1976 excavation have the name Fu Hao inside. The National Museum example has a lid behind its head and a smaller owl on its tail.', 'observation',
  ['source.shang.nmc', 'source.shang.henan']);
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

const claims = [period, owls, identification, bronze, offerings, authority, cracks, script, birth, shell, weather, service, decision, burial, figure, regions];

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
    { id: 'option.shang.command', label: 'By leading the king’s soldiers into battle.', feedback: 'Look back at “Fu Hao led ceremonies and soldiers”. Compare what the king asked his wife to do with what he asked his ancestors to do.' },
    { id: 'option.shang.fortune', label: 'By keeping the people of the kingdom safe from harm.', feedback: 'Yes. As you read in “Food and drink for ancestors”, the king believed his dead relatives could protect the people he ruled.' },
    { id: 'option.shang.records', label: 'By studying the cracks and predicting what would happen.', feedback: 'Look back at “What the king predicted”. Who studied the shape of a crack?' },
  ],
  hint: 'Read “Fu Hao led ceremonies and soldiers” again. What did the king ask his dead relatives for?',
  explanation: 'The king believed his ancestors could bring good luck or disaster. He asked for their help when his people faced danger.',
};

const recordQuestion: UnderstandingPrompt = {
  id: 'prompt.shang.keep-a-line', lessonId, kind: 'concise-explanation', required: true, minimumResponseLength: 20,
  question: 'A museum sign has room for one story about oracle bones. Would you pick the king’s warning about thunder or the scribe’s note about rain? Either works. Explain your choice in one or two sentences using the lesson.',
  hint: 'Look back at “What the king predicted”. Try “I’d pick … because it shows visitors what the Shang wrote down about …”',
  explanation: 'Either choice works. The warning preserves what the king thought might happen when people offered wine to an ancestor. The rain report preserves what people actually noticed that morning. Look for a reason tied to the record, not a verdict on whether the king was right.',
};

const sections: Lesson['sections'] = [
  {
    id: 'section.shang.owls', heading: 'Fu Hao’s bronze owls',
    purpose: 'Connect a name found inside a vessel to the family that ruled the Shang kingdom.',
    modules: [
      {
        id: 'module.shang.owls', type: 'prose', ...support(owls, identification, period, authority, offerings, bronze),
        body: 'In northern China, archaeologists digging up an ancient grave found two jars shaped like owls. Both were made of a metal called [[bronze]]. The same name was written on the inside of both jars: [[Fu Hao]]. The archaeologists had seen that name before, carved into turtle shells found elsewhere.\n\nFu Hao was one of the wives of the king who ruled the Shang kingdom about 3,200 years ago. Her name appeared on so many objects in the grave, or tomb, that archaeologists think she was buried there.\n\nOne owl has a lid just behind its head and a tiny owl on its tail. Both jars were made to hold wine. At family ceremonies, the king offered wine from jars like these as a gift to relatives who had died.\n\nWhy would a king ask his dead relatives for help running a kingdom?',
      },
      shangOwl,
    ],
  },
  {
    id: 'section.shang.offerings', heading: 'Food and drink for ancestors',
    purpose: 'Explain why a ceremony drew on the skilled work of a city.',
    modules: [
      {
        id: 'module.shang.workshops', type: 'prose', ...support(period, bronze, owls, offerings, authority),
        body: 'Back in Fu Hao’s day, around 1200 BCE, the king ruled from a city called [[Anyang]]. Wealthy families there gave food and wine to their [[ancestors]], family members like grandparents and great-grandparents who had died.\n\nSome of the king’s ancestors had been kings themselves. He believed they could bring good luck or disaster to the people he ruled. So he led ceremonies to give them gifts and ask for their help.\n\nMaking the jars for those ceremonies took teams of skilled workers. In large workshops at Anyang, they melted two metals together, copper and tin, to make bronze.',
      },
      shangLocator,
    ],
  },
  {
    id: 'section.shang.regions', heading: 'Bronze in another city',
    purpose: 'Compare two cities’ uses of bronze jars and introduce the question of what the writing at Anyang adds.',
    modules: [
      {
        id: 'module.shang.figure', type: 'prose', ...support(figure, regions, offerings, owls, script),
        body: 'The Shang weren’t the only people in ancient China who made bronze jars for ceremonies. In [[Sanxingdui]], a city far to the southwest of Anyang, workers made a bronze statue of a kneeling person. A bronze jar rests on the person’s head.\n\nAt Sanxingdui, the statue carries the jar. At Anyang, the owl itself is the jar. Both cities had skilled bronze workers, and each had its own way of making things for ceremonies.\n\nAt Anyang we can go a step further. We can read what the king said before one of those ceremonies.',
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
        body: 'What might happen on the day the king offered wine to an ancestor? The king looked for an answer in the shape of a crack.\n\nPeople trained to make these cracks heated a spot on a turtle shell or a shoulder bone from cattle. The king studied the crack and said what he thought would happen. A scribe, someone whose job was to write, carved the king’s prediction into the shell or bone.\n\nWe call these shells and bones [[oracle bones]]. The words on them are among the earliest examples of Chinese writing that experts can read. That’s how we know what the king predicted about the day of the wine ceremony. He warned that there might be thunder.\n\nSometimes a scribe added what happened later. This time the scribe wrote that it rained early on the morning of the ceremony. The note says nothing about whether anyone heard thunder.',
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
        body: 'Fu Hao led some of the royal ceremonies herself. She also led soldiers into battle. Before going to war, the royal family looked for signs in cracks just as they did before offering wine.\n\nThe writing on one oracle bone asks whether Fu Hao should go to war alongside another leader. A separate question about war asks whether the ancestors would help keep disaster away. The king could ask his wife to lead his soldiers. He asked his dead relatives for protection.\n\nRoyal ceremonies could cost people their lives. In the tomb with the two owls, archaeologists found the remains of 16 people. They believe those people were killed as part of the funeral ceremony, a practice called human sacrifice.\n\nThe owls were just two of the 468 bronze objects in the tomb. Now think of the work that went into making even one of those jars. When a Shang king offered wine to his ancestors, he believed he was asking for help for his whole kingdom. That made leading a family ceremony part of his job as king.',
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
  significance: 'The Shang royal family led ceremonies and sent soldiers to war. Their bronze jars and the words carved into bones and shells tell us why they asked their ancestors for help.',
  learningOutcome: 'You explained why Shang kings turned to their ancestors and chose what you would keep from one of their records.',
  sections, sectionIdsRequired: sections.map(section => section.id),
  claimIds: claims.map(item => item.id), sourceIds: sources.map(item => item.id),
  heroMediaId: 'media.shang.sunrise', heroLabel: 'Historical reconstruction',
  heroCaption: 'Archaeologists found roads, canals and pottery workshops at Anyang. The artist imagined this morning in the city.',
  mediaIds: shangMedia.map(item => item.id), orientationMapModuleId: shangLocator.id,
  promptIds: [ancestorsCheck.id, recordQuestion.id],
  terms: [
    { id: 'term.shang.fu-hao', label: 'Fu Hao', kind: 'person', featured: true, primarySectionId: 'section.shang.owls',
      gloss: 'A king’s wife who led soldiers and ceremonies',
      definition: 'One of King Wu Ding’s wives. Her name appears on bronze containers and in records carved on turtle shells.', ...support(identification, owls, birth, service) },
    { id: 'term.shang.anyang', label: 'Anyang', kind: 'place', primarySectionId: 'section.shang.offerings',
      definition: 'The last capital of the Shang kingdom, on the Huan River in northern China.', ...support(period) },
    { id: 'term.shang.bronze', label: 'bronze', kind: 'word', primarySectionId: 'section.shang.owls',
      definition: 'A metal made by mixing copper with other metals such as tin.', ...support(bronze) },
    { id: 'term.shang.ancestors', label: 'ancestors', kind: 'word', featured: true, primarySectionId: 'section.shang.offerings',
      gloss: 'Family members like grandparents and great-grandparents',
      definition: 'People you come from, like your grandparents and their grandparents. Shang kings made offerings to ancestors who had died.', ...support(offerings, authority) },
    { id: 'term.shang.oracle-bones', label: 'oracle bones', kind: 'thing', featured: true, primarySectionId: 'section.shang.records',
      gloss: 'Bones and shells studied for signs of the future',
      definition: 'Animal bones and turtle shells that people heated to make cracks. They read the cracks as signs of what might happen.', ...support(cracks) },
    { id: 'term.shang.sanxingdui', label: 'Sanxingdui', kind: 'place', primarySectionId: 'section.shang.regions',
      definition: 'An ancient city in southwest China where people made bronze figures and jars for ceremonies.', ...support(figure, regions) },
  ],
};

export const shangContent: AuthoredContentModule = {
  sources, claims, lessons: [lesson], prompts: [ancestorsCheck, recordQuestion], media: shangMedia, cards: [shangOwlCard],
};
