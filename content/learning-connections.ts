/** Editorial learning bridges using the existing published explanations.
 * These are invitations to retrieve, not mastery records or prerequisites. */
export type LearningConnection = {
  retrieve?: { lessonId: string; prompt: string };
  extend: string;
  revisit?: { lessonId: string; prompt: string };
  reasoningSkill: string;
};

export const learningConnectionsByLessonId: Record<string, LearningConnection> = {
  'lesson.indus.cities-and-signs': {
    retrieve: { lessonId: 'lesson.writing.early-systems', prompt: 'How could durable marks help people coordinate goods and work?' },
    extend: 'Use shared measures, water systems and seals to investigate coordination where the inscriptions remain unread.',
    reasoningSkill: 'Combine archaeological patterns with context while separating organized work from a particular form of rule.',
  },
  'lesson.humans.homo-sapiens-origins': {
    extend: 'Start with a question we will return to: what can surviving evidence tell us, and what does it leave uncertain?',
    revisit: { lessonId: 'lesson.humans.migrations-and-interbreeding', prompt: 'How does ancient DNA add to the story told by fossils?' },
    reasoningSkill: 'Distinguish an observation from an inference and name a limit of evidence.',
  },
  'lesson.humans.migrations-and-interbreeding': {
    retrieve: { lessonId: 'lesson.humans.homo-sapiens-origins', prompt: 'Why could one fossil site not settle where our species began?' },
    extend: 'Bring that caution to fossils and ancient DNA as you follow migrations and encounters.',
    revisit: { lessonId: 'lesson.humans.sahul-crossing', prompt: 'What can evidence show about a journey when the travellers left no written account?' },
    reasoningSkill: 'Compare what different kinds of evidence can establish.',
  },
  'lesson.humans.sahul-crossing': {
    retrieve: { lessonId: 'lesson.humans.migrations-and-interbreeding', prompt: 'What can a trace of ancient people tell us about movement, and what remains unknown?' },
    extend: 'Use archaeology and changing geography to examine sea crossings without inventing the missing voyage.',
    revisit: { lessonId: 'lesson.farming.multiple-origins', prompt: 'How can traces from several places challenge a single story of change?' },
    reasoningSkill: 'Separate evidence of arrival from hypotheses about routes and methods.',
  },
  'lesson.farming.multiple-origins': {
    retrieve: { lessonId: 'lesson.humans.homo-sapiens-origins', prompt: 'Why does evidence from several places matter?' },
    extend: 'Compare several beginnings of farming instead of treating one place as a model for everyone.',
    revisit: { lessonId: 'lesson.farming.settlements', prompt: 'How did growing food change everyday life in one settlement?' },
    reasoningSkill: 'Compare change across regions without assuming a single path.',
  },
  'lesson.technology.wheels-metals-and-work': {
    retrieve: { lessonId: 'lesson.farming.settlements', prompt: 'How did keeping animals and storing food change what a village could do?' },
    extend: 'Follow a copper axe and a wooden wheel to see how new technologies depended on many skills, materials and trained animals.',
    revisit: { lessonId: 'lesson.uruk.first-city', prompt: 'How did a city organize the specialist work that tools, carts and metals needed?' },
    reasoningSkill: 'Compare dated finds from several places to reach a qualified conclusion about where a technology began.',
  },
  'lesson.farming.settlements': {
    retrieve: { lessonId: 'lesson.farming.multiple-origins', prompt: 'Why was farming a gradual change with different beginnings?' },
    extend: 'Look closely at one settlement to weigh the opportunities and costs of living together.',
    revisit: { lessonId: 'lesson.uruk.first-city', prompt: 'Which problems change when a settlement becomes a city?' },
    reasoningSkill: 'Connect material evidence to daily life and weigh consequences.',
  },
  'lesson.animals.domestication-and-pastoralism': {
    retrieve: { lessonId: 'lesson.farming.settlements', prompt: 'How did a few sheep and goats fit into life at Boncuklu?' },
    extend: 'Follow animals from hunted prey to managed herds, and see why moving with them became a way of life of its own.',
    reasoningSkill: 'Compare two evidence patterns, hunted and herded bones, to infer people’s choices.',
  },
  'lesson.uruk.first-city': {
    retrieve: { lessonId: 'lesson.farming.settlements', prompt: 'What opportunities and difficulties came with living close together?' },
    extend: 'Examine how food, work, and records connected people in a much larger city.',
    revisit: { lessonId: 'lesson.writing.early-systems', prompt: 'Why might a city need records that outlast a conversation?' },
    reasoningSkill: 'Explain how several parts of a social system depend on each other.',
  },
  'lesson.writing.early-systems': {
    retrieve: { lessonId: 'lesson.uruk.first-city', prompt: 'Why did people coordinating food and work need records?' },
    extend: 'Follow the marks on clay and ask what these records could communicate.',
    revisit: { lessonId: 'lesson.egypt.nile-state', prompt: 'What can a ruler’s surviving image tell us, and what can it not prove?' },
    reasoningSkill: 'Interpret a record in context without assuming it works like modern writing.',
  },
  'lesson.egypt.nile-state': {
    retrieve: { lessonId: 'lesson.uruk.first-city', prompt: 'How could organising food and work support political power?' },
    extend: 'Compare that idea with the Nile and with the claims a royal object presents.',
    revisit: { lessonId: 'lesson.egypt.pyramids-and-state-labor', prompt: 'Which evidence can connect a monument to builders and rulers?' },
    reasoningSkill: 'Distinguish a claim to power from evidence of how power worked.',
  },
  'lesson.caral.andean-urbanism': {
    retrieve: { lessonId: 'lesson.uruk.first-city', prompt: 'Which relationships helped people live and work in a city?' },
    extend: 'Compare an Andean urban case without assuming it followed Mesopotamia’s path.',
    revisit: { lessonId: 'lesson.egypt.pyramids-and-state-labor', prompt: 'What does a monumental building reveal about organised work?' },
    reasoningSkill: 'Compare societies while testing the limits of the comparison.',
  },
  'lesson.egypt.pyramids-and-state-labor': {
    retrieve: { lessonId: 'lesson.egypt.nile-state', prompt: 'Why does a royal claim need to be checked against other evidence?' },
    extend: 'Keep date, builder, use, and purpose separate as you compare surviving traces.',
    reasoningSkill: 'Evaluate an attribution using context and multiple kinds of evidence.',
  },
  'lesson.nubia.kerma-and-nile-world': {
    retrieve: { lessonId: 'lesson.egypt.nile-state', prompt: 'How could organizing food and work support political power along the Nile?' },
    extend: 'Follow food, skilled work, buildings and traveling objects to understand Kerma as a powerful kingdom with changing ties to Egypt.',
    reasoningSkill: 'Distinguish evidence of local production from evidence that an object moved between communities.',
  },
  'lesson.mesopotamia.akkadian-empire': {
    retrieve: { lessonId: 'lesson.nubia.kerma-and-nile-world', prompt: 'In Nubia, the kingdom of Kerma traded with Egypt without being ruled by it. What do you think one kingdom has to do to rule another?' },
    extend: 'Follow Akkad’s kings from their boasts to two northern cities, Leilan and Urkesh, to see what it took to stay in charge after a victory.',
    reasoningSkill: 'Test a royal claim against place-specific evidence and qualify what kind of political connection it supports.',
  },
  'lesson.bronze-age.exchange-networks': {
    retrieve: { lessonId: 'lesson.technology.wheels-metals-and-work', prompt: 'Bronze is copper mixed with a little tin. Why was tin so much harder to get than copper?' },
    extend: 'Follow tin by donkey caravan from Assur to Kanesh and by ship past Uluburun, to see the families, weavers, sailors and rulers who made long-distance trade work.',
    reasoningSkill: 'Explain how a system worked from the records of the people inside it, then weigh a trade-off between safety and cost.',
  },
  'lesson.steppe.chariots-and-mobility': {
    retrieve: { lessonId: 'lesson.technology.wheels-metals-and-work', prompt: 'Once someone had made a wooden wheel, what else did people need to move a loaded wagon?' },
    extend: 'Start with two empty pits and work out how wheel makers and herders helped a king travel fast.',
    reasoningSkill: 'Use several clues to explain what might have disappeared and what we still cannot tell.',
  },
  'lesson.mesopotamia.law-and-kingship': {
    retrieve: { lessonId: 'lesson.mesopotamia.akkadian-empire', prompt: 'The kings of Akkad won many cities. What did they need so that those cities kept doing what they said?' },
    extend: 'Follow Hammurabi from a small kingdom to a large one, then see how he ran it in writing: letters to his officials and laws carved in stone.',
    reasoningSkill: 'Explain a political change, then connect a legal case to the practical problem and responsibility it addresses.',
  },
  'lesson.china.shang-bronze-and-writing': {
    retrieve: { lessonId: 'lesson.technology.wheels-metals-and-work', prompt: 'What did workers need to know how to do to turn copper and tin into a bronze jar?' },
    extend: 'Find out why making a bronze jar mattered to a family that ruled a kingdom.',
    reasoningSkill: 'Distinguish what a king thought would happen from what a writer later reported.',
  },
  'lesson.bronze-age.diplomacy-and-rivalry': {
    retrieve: { lessonId: 'lesson.bronze-age.exchange-networks', prompt: 'What could happen to trade if merchants could no longer travel safely between kingdoms?' },
    extend: 'Follow a complaint about an attack on merchants, then see how two kings made a promise that could send an army to war.',
    reasoningSkill: 'Compare a request with a written promise and work out when a ruler had to act.',
  },
};
