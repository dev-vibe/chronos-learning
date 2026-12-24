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
    retrieve: { lessonId: 'lesson.egypt.pyramids-and-state-labor', prompt: 'If you couldn’t read Merer’s log, what would still tell you people worked together at Giza?' },
    extend: 'In an Indus street, start with the sand beside a drain.',
    reasoningSkill: 'Combine archaeological patterns with context while separating organized work from a particular form of rule.',
  },
  'lesson.humans.homo-sapiens-origins': {
    extend: 'What could have changed the date by so much? Look for something in the cave that once got very hot.',
    revisit: { lessonId: 'lesson.humans.migrations-and-interbreeding', prompt: 'How does ancient DNA add to the story told by fossils?' },
    reasoningSkill: 'Distinguish an observation from an inference and name a limit of evidence.',
  },
  'lesson.humans.migrations-and-interbreeding': {
    retrieve: { lessonId: 'lesson.humans.homo-sapiens-origins', prompt: 'What did the miners at Jebel Irhoud find that they weren’t looking for?' },
    extend: 'The cave in Romania gives us a different kind of clock. Look at the lengths of the pieces of DNA.',
    revisit: { lessonId: 'lesson.humans.sahul-crossing', prompt: 'What can evidence show about a journey when the travellers left no written account?' },
    reasoningSkill: 'Compare what different kinds of evidence can establish.',
  },
  'lesson.humans.sahul-crossing': {
    retrieve: { lessonId: 'lesson.humans.migrations-and-interbreeding', prompt: 'How did we know that someone reached Romania, even without a record of the journey?' },
    extend: 'Try the crossing twice, once drifting and once steering.',
    revisit: { lessonId: 'lesson.farming.multiple-origins', prompt: 'How can traces from several places challenge a single story of change?' },
    reasoningSkill: 'Separate evidence of arrival from hypotheses about routes and methods.',
  },
  'lesson.farming.multiple-origins': {
    retrieve: { lessonId: 'lesson.humans.sahul-crossing', prompt: 'At Sahul, what had people worked out how to do long before they grew crops?' },
    extend: 'Follow one plant through a harvest. Then see what a ditch can tell you where seeds are hard to find.',
    revisit: { lessonId: 'lesson.farming.settlements', prompt: 'How did growing food change everyday life in one settlement?' },
    reasoningSkill: 'Compare change across regions without assuming a single path.',
  },
  'lesson.technology.wheels-metals-and-work': {
    retrieve: { lessonId: 'lesson.animals.domestication-and-pastoralism', prompt: 'What can a living animal do for a family besides supply milk?' },
    extend: 'Keep one eye on the axe and the other on a cart. Which jobs could one person do alone?',
    revisit: { lessonId: 'lesson.uruk.first-city', prompt: 'How did a city organize the specialist work that tools, carts and metals needed?' },
    reasoningSkill: 'Compare dated finds from several places to reach a qualified conclusion about where a technology began.',
  },
  'lesson.farming.settlements': {
    retrieve: { lessonId: 'lesson.farming.multiple-origins', prompt: 'Could a family tend a garden and still move at certain times of year?' },
    extend: 'Here people stayed for generations. Find the food they kept inside and the trouble that came with close neighbors.',
    revisit: { lessonId: 'lesson.uruk.first-city', prompt: 'Which problems change when a settlement becomes a city?' },
    reasoningSkill: 'Connect material evidence to daily life and weigh consequences.',
  },
  'lesson.animals.domestication-and-pastoralism': {
    retrieve: { lessonId: 'lesson.farming.settlements', prompt: 'What could people at Çatalhöyük leave safely in a bin?' },
    extend: 'Now your food can walk away, and it needs food and water of its own.',
    reasoningSkill: 'Compare two evidence patterns, hunted and herded bones, to infer people’s choices.',
  },
  'lesson.uruk.first-city': {
    retrieve: { lessonId: 'lesson.technology.wheels-metals-and-work', prompt: 'Who had to work together before a cart could roll?' },
    extend: 'Imagine arranging food for everyone who dug a canal. How would you know that each person got a share?',
    revisit: { lessonId: 'lesson.writing.early-systems', prompt: 'Why might a city need records that outlast a conversation?' },
    reasoningSkill: 'Explain how several parts of a social system depend on each other.',
  },
  'lesson.writing.early-systems': {
    retrieve: { lessonId: 'lesson.uruk.first-city', prompt: 'What might people have handed out in all those bowls at Uruk?' },
    extend: 'Look for marks that could keep track of a share after somebody ate it.',
    revisit: { lessonId: 'lesson.egypt.nile-state', prompt: 'What can a ruler’s surviving image tell us, and what can it not prove?' },
    reasoningSkill: 'Interpret a record in context without assuming it works like modern writing.',
  },
  'lesson.egypt.nile-state': {
    retrieve: { lessonId: 'lesson.writing.early-systems', prompt: 'Whose work could disappear behind a number on an Uruk tablet?' },
    extend: 'Now a king takes up almost the whole picture. Look for the people who made his rule possible.',
    revisit: { lessonId: 'lesson.egypt.pyramids-and-state-labor', prompt: 'Which evidence can connect a monument to builders and rulers?' },
    reasoningSkill: 'Distinguish a claim to power from evidence of how power worked.',
  },
  'lesson.caral.andean-urbanism': {
    retrieve: { lessonId: 'lesson.uruk.first-city', prompt: 'How did people at Uruk keep track of goods?' },
    extend: 'Across the ocean, builders raised huge platforms without leaving accounts like those. Try following a cotton thread.',
    revisit: { lessonId: 'lesson.egypt.pyramids-and-state-labor', prompt: 'What does a monumental building reveal about organised work?' },
    reasoningSkill: 'Compare societies while testing the limits of the comparison.',
  },
  'lesson.egypt.pyramids-and-state-labor': {
    retrieve: { lessonId: 'lesson.caral.andean-urbanism', prompt: 'What did archaeologists date inside the mounds at Caral?' },
    extend: 'In Egypt the age of the wood and the age of the building can be different. Try the boat crew’s log next.',
    reasoningSkill: 'Evaluate an attribution using context and multiple kinds of evidence.',
  },
  'lesson.nubia.kerma-and-nile-world': {
    retrieve: { lessonId: 'lesson.egypt.nile-state', prompt: 'Who did the Narmer Palette put at the center of its picture of Egypt?' },
    extend: 'Go south along the same river. In Kerma, try building a picture of power starting with the people who made the pots.',
    reasoningSkill: 'Distinguish evidence of local production from evidence that an object moved between communities.',
  },
  'lesson.mesopotamia.akkadian-empire': {
    retrieve: { lessonId: 'lesson.nubia.kerma-and-nile-world', prompt: 'Whose daily work fed Kerma’s builders?' },
    extend: 'In northern Mesopotamia even a conquering king needed a way to feed workers. Compare two cities under his rule.',
    reasoningSkill: 'Test a royal claim against place-specific evidence and qualify what kind of political connection it supports.',
  },
  'lesson.bronze-age.exchange-networks': {
    retrieve: { lessonId: 'lesson.technology.wheels-metals-and-work', prompt: 'Why did the people of Ur have to get metal from somewhere else?' },
    extend: 'A shipwreck shows one cargo. A family’s letters tell us what it cost to move goods over land.',
    reasoningSkill: 'Explain how a system worked from the records of the people inside it, then weigh a trade-off between safety and cost.',
  },
  'lesson.steppe.chariots-and-mobility': {
    retrieve: { lessonId: 'lesson.technology.wheels-metals-and-work', prompt: 'What had to pull a cart with solid wheels?' },
    extend: 'Look for the difference a lighter wheel could make, then ask what two horses had to learn.',
    reasoningSkill: 'Use several clues to explain what might have disappeared and what we still cannot tell.',
  },
  'lesson.mesopotamia.law-and-kingship': {
    retrieve: { lessonId: 'lesson.mesopotamia.akkadian-empire', prompt: 'What could an official sent from Akkad do when the king was far away?' },
    extend: 'Hammurabi could send instructions on clay. What would you want in writing if a neighbor flooded your field?',
    reasoningSkill: 'Explain a political change, then connect a legal case to the practical problem and responsibility it addresses.',
  },
  'lesson.china.shang-bronze-and-writing': {
    retrieve: { lessonId: 'lesson.technology.wheels-metals-and-work', prompt: 'Who had to work together to turn metal into a finished object?' },
    extend: 'Here a family put bronze to work at ceremonies. Follow the name inside a pair of owls.',
    reasoningSkill: 'Distinguish what a king thought would happen from what a writer later reported.',
  },
  'lesson.bronze-age.diplomacy-and-rivalry': {
    retrieve: { lessonId: 'lesson.bronze-age.exchange-networks', prompt: 'Who kept the caravan routes open, and what did the merchants pay in return?' },
    extend: 'Follow a message about a murder on the road. What could one king expect another to do about it?',
    reasoningSkill: 'Compare a request with a written promise and work out when a ruler had to act.',
  },
  'lesson.humans.ice-age-lifeways': {
    retrieve: { lessonId: 'lesson.humans.sahul-crossing', prompt: 'What supplies might you need when setting off across open water?' },
    extend: 'Picture the walk home with a broken hunting tool. What could you use again?',
    reasoningSkill: 'Infer a possible repair from broken parts and the chips left by making new ones.',
  },
  'lesson.mesoamerica.olmec-world': {
    retrieve: { lessonId: 'lesson.farming.multiple-origins', prompt: 'Which plants did people in the Americas grow near home?' },
    extend: 'Some of the stone buried at La Venta came from hundreds of miles away. How can we tell?',
    reasoningSkill: 'Use mineral comparisons to trace a material while leaving its route open.',
  },
  'lesson.alphabets.mediterranean-transmission': {
    retrieve: { lessonId: 'lesson.writing.early-systems', prompt: 'What did a writer choose to record on a clay tablet?' },
    extend: 'Listen for the sounds a writer chose to mark on a Greek jug.',
    reasoningSkill: 'Compare a borrowed shape with the sound it records in a different language.',
  },
  'lesson.china.zhou-mandate-and-order': {
    retrieve: { lessonId: 'lesson.china.shang-bronze-and-writing', prompt: 'Whose name was hidden inside a pair of bronze owls?' },
    extend: 'A message inside another bronze tells an official why the winners of a war should worry.',
    reasoningSkill: 'Read a royal account of victory as an argument about how to govern.',
  },
  'lesson.assyria.empire-and-deportation': {
    retrieve: { lessonId: 'lesson.egypt.pyramids-and-state-labor', prompt: 'What supplies did the people working at Giza need each day?' },
    extend: 'An Assyrian governor has thousands of people to feed. Who made them leave home?',
    reasoningSkill: 'Compare an official’s supply problem with a palace image of the families forced to move.',
  },
  'lesson.greece.epic-law-and-public-argument': {
    retrieve: { lessonId: 'lesson.writing.early-systems', prompt: 'What could someone learn from marks left on clay long after the writer was gone?' },
    extend: 'At Dreros, people put a limit on a judge’s power in writing. Would you keep their rule?',
    reasoningSkill: 'Compare a story, a public rule and an argument that anyone could check against the sky.',
  },
  'lesson.humans.peopling-americas': {
    "retrieve": {
      "lessonId": "lesson.humans.sahul-crossing",
      "prompt": "When the sea was lower, what still stood between the island travellers and Sahul?"
    },
    "extend": "Draw the shore in winter and summer. Mark one place where freezing water could help people travel and one where open water could help them eat.",
    "reasoningSkill": "Compare the age of a footprint with the date a path opened to see whether people could have used it in time."
  },
  'lesson.india.vedic-upanishadic-inquiry': {
    "retrieve": {
      "lessonId": "lesson.animals.domestication-and-pastoralism",
      "prompt": "Why did the herders at Ganj Dareh keep so many female goats alive?"
    },
    "extend": "Tell the cattle story from the pupil’s point of view. Where would you have to stop because the pupil was away with the herd?",
    "reasoningSkill": "Trace a decision back to the desire that set it in motion."
  },
  'lesson.greece.polis-citizenship-exclusion': {
    "retrieve": {
      "lessonId": "lesson.greece.epic-law-and-public-argument",
      "prompt": "In the town on Achilles' shield, people shouted for both sides. Who got to judge the case?"
    },
    "extend": "Compare the crowd on Achilles' shield with the men shouting in Sparta. Whose shouts counted as votes?",
    "reasoningSkill": "Tell the difference between helping to change a decision and having the right to vote on it."
  },
  'lesson.india.buddhist-jain-challenges': {
    "retrieve": {
      "lessonId": "lesson.greece.epic-law-and-public-argument",
      "prompt": "What bothered the Greek poet Xenophanes about the way Homer’s gods behaved?"
    },
    "extend": "Try looking at the path through a Jain monk’s eyes. What could he do before the accident the Buddha asks Upali to imagine?",
    "reasoningSkill": "Use a Jain walking rule to explain how a monk could prevent the accident in a Buddhist story."
  },
  'lesson.china.confucian-daoist-legalist-debates': {
    "retrieve": {
      "lessonId": "lesson.china.zhou-mandate-and-order",
      "prompt": "Why did the Zhou think Heaven might take away their right to rule?"
    },
    "extend": "Put yourself in the place of an official who must recommend an honest person. How would you decide whose name to send to Emperor Wu?",
    "reasoningSkill": "Use competing ideas about governing to advise a king faced with dishonest officials."
  },
  'lesson.persia.achaemenid-empire': {
    "retrieve": {
      "lessonId": "lesson.assyria.empire-and-deportation",
      "prompt": "Why did an Assyrian governor ask for help when 6,000 prisoners arrived?"
    },
    "extend": "Put the governor’s letter beside Karma’s clay records. Which would you use to check that someone actually handed out flour?",
    "reasoningSkill": "Turn an order into a record of what happened and a decision for tomorrow."
  },
  'lesson.rome.republic-and-expansion': {
    "retrieve": {
      "lessonId": "lesson.mesopotamia.law-and-kingship",
      "prompt": "What did Hammurabi order his official to do about the shepherd’s field?"
    },
    "extend": "Compare Hammurabi’s letter with the vote on the Roman land law. Who had the power to give someone a field in each story?",
    "reasoningSkill": "Use the order of the two votes to explain how one elected official got past another."
  },
  'lesson.greece.socrates-plato-and-good-life': {
    "retrieve": {
      "lessonId": "lesson.greece.epic-law-and-public-argument",
      "prompt": "In the Greek town of Dreros, what happened to a judge’s decisions if he took the job again too soon?"
    },
    "extend": "Socrates would keep asking questions even if a court told him to stop. How could he say that and still refuse to escape?",
    "reasoningSkill": "Weigh Crito’s worry as a father’s friend against the answer Socrates imagines the Laws giving him."
  },
  'lesson.hellenistic.connected-world': {
    "retrieve": {
      "lessonId": "lesson.egypt.nile-state",
      "prompt": "What does Narmer wear on his head on the two sides of his carved stone?"
    },
    "extend": "Put Narmer’s crowns beside the gold wreath in Alexandria. How would you explain the difference to someone who thought both men were kings?",
    "reasoningSkill": "Compare what two people could decide for each other to work out who held power."
  },
  'lesson.greece.aristotle-and-hellenistic-schools': {
    "retrieve": {
      "lessonId": "lesson.greece.epic-law-and-public-argument",
      "prompt": "In the Iliad, what did a rainbow sent by Zeus mean for people watching the sky?"
    },
    "extend": "Return to Priam on his knees and try giving a Stoic’s answer to Aristotle about the king’s courage.",
    "reasoningSkill": "Compare two teachers’ ideas by asking what each would say about the same loss."
  },
  'lesson.india.maurya-and-ashoka': {
    "retrieve": {
      "lessonId": "lesson.assyria.empire-and-deportation",
      "prompt": "What happened to families the Assyrian army forced to leave a captured city?"
    },
    "extend": "Go back to the judges at Dhauli. Think of one question a visiting inspector could ask a prisoner's family about the judge's work.",
    "reasoningSkill": "Compare the king's account of the war with the orders he gave his judges in the land he conquered."
  },
  'lesson.china.qin-unification': {
    "retrieve": {
      "lessonId": "lesson.china.zhou-mandate-and-order",
      "prompt": "What warning from a Zhou king did Yu have cast inside his bronze pot?"
    },
    "extend": "Look for the county offices when the Han take over. Which jobs would a new ruler still need someone to do?",
    "reasoningSkill": "Explain how the same order could help a ruler finish a project and make life harder for a family."
  },
  'lesson.china.han-state-and-silk-roads': {
    "retrieve": {
      "lessonId": "lesson.bronze-age.exchange-networks",
      "prompt": "How could tin get from a mine to a distant city if each trader traveled only part of the way?"
    },
    "extend": "Follow the Wusun envoys east. What could they learn by visiting Han lands that they might miss by listening to Zhang?",
    "reasoningSkill": "Separate what a traveler saw from what people told him and what he guessed about a new way west."
  },
  'lesson.china.han-confucian-imperial-synthesis': {
    "retrieve": {
      "lessonId": "lesson.china.zhou-mandate-and-order",
      "prompt": "What did the old poem warn the Zhou that Heaven could take away?"
    },
    "extend": "Compare the poet's warning to the Zhou with the warning Cai Yong gave Emperor Ling after the thunder.",
    "reasoningSkill": "Explain why two people who agree on the words of a passage might give a ruler different advice."
  },
  'lesson.rome.mediterranean-empire': {
    "retrieve": {
      "lessonId": "lesson.egypt.nile-state",
      "prompt": "What jobs did people do when a boat carrying grain reached a landing on the Nile?"
    },
    "extend": "You unload ships carrying timber in Alexandria. What would you tell the officer if you wanted permission to stay?",
    "reasoningSkill": "Use the rights listed in a soldier's grant to work out how citizenship could change what a family owed in taxes."
  },
  'lesson.mesoamerica.teotihuacan-metropolis': {
    "retrieve": {
      "lessonId": "lesson.mesoamerica.olmec-world",
      "prompt": "Where did the jade buried at La Venta probably come from?"
    },
    "extend": "Trace the shells from two coasts to one home and compare their journey with the trip the jade made to La Venta.",
    "reasoningSkill": "Use what people left in a floor and what they buried below a drain to tell where they worked and how far goods traveled."
  },
};
