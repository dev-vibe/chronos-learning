import type { Journey } from '../../src/domains/contracts';

export const worldHistoryJourney: Journey = {
  id: 'journey.world-history',
  title: 'World History',
  kind: 'world-history',
  status: 'published',
  learnerPromise: 'Follow the choices people made about where to live, who to trust and how to share power.',
  openingQuestion: 'When people depend on one another, who gets to make the rules?',
  description: 'Start with a human skull in a mine. Follow the trail through homes, cities and kingdoms, all the way to the world we live in.',
  period: 'Deep history to the present',
  region: 'Global',
  approximateMinutes: 80,
  featured: true,
  prerequisiteJourneyIds: [],
  relatedJourneyIds: [],
  entryLessonId: 'lesson.humans.homo-sapiens-origins',
  // Chapters follow the canonical World Spine roster in
  // docs/content/data/world-spine-canonical-roster.csv, so entry identities stay
  // stable as the earlier positions are backfilled.
  chapters: [
    {
      id: 'chapter.world-history.human-beginnings',
      title: 'Human Beginnings and Food Systems',
      position: 0,
      entries: [
        { id: 'entry.world-history.homo-sapiens-origins', lessonId: 'lesson.humans.homo-sapiens-origins', position: 0, required: true, framing: 'One African hillside gives you a date. The puzzle is how people thousands of kilometres apart came to share features.' },
        { id: 'entry.world-history.migrations-and-interbreeding', lessonId: 'lesson.humans.migrations-and-interbreeding', position: 1, required: true, framing: 'The shape of a bone offers one clue. DNA inside it can reveal a relative.' },
        { id: 'entry.world-history.sahul-crossing', lessonId: 'lesson.humans.sahul-crossing', position: 2, required: true, framing: 'The first travellers left no boats for us to inspect. The water between the islands gives us a way to test the trip.' },
        { id: 'entry.world-history.ice-age-lifeways', lessonId: 'lesson.humans.ice-age-lifeways', position: 3, required: true, framing: "After a sea crossing, follow a shorter trip back to an Ice Age camp where hunters could repair their weapons." },
        { id: 'entry.world-history.multiple-origins', lessonId: 'lesson.farming.multiple-origins', position: 4, required: true, framing: 'Compare wheat that breaks apart in your hand with the buried gardens of New Guinea.' },
        { id: 'entry.world-history.farming', lessonId: 'lesson.farming.settlements', position: 5, required: true, framing: 'Follow a ladder from a crowded rooftop to a quiet room full of food.' },
        { id: 'entry.world-history.animals-herding', lessonId: 'lesson.animals.domestication-and-pastoralism', position: 6, required: true, framing: 'A print puts an animal in the village. A pile of bones reveals which animals people kept alive.' },
      ],
    },
    {
      id: 'chapter.world-history.cities-and-states',
      title: 'Cities, States, and Bronze Age Networks',
      position: 1,
      entries: [
        { id: 'entry.world-history.wheels-metals-and-work', lessonId: 'lesson.technology.wheels-metals-and-work', position: 0, required: true, framing: 'Follow the copper in a blade, then find the tiny repair that kept a wooden wheel turning.' },
        { id: 'entry.world-history.uruk', lessonId: 'lesson.uruk.first-city', position: 1, required: true, framing: 'Trace a bowlful of grain back to the field, the canal and the people who kept the water moving.' },
        { id: 'entry.world-history.writing', lessonId: 'lesson.writing.early-systems', position: 2, required: true, framing: 'Separate the picture made with a seal from the marks someone added to keep count.' },
        { id: 'entry.world-history.egypt-nile-state', lessonId: 'lesson.egypt.nile-state', position: 3, required: true, framing: 'Compare what Narmer wanted people to see with the work of moving goods and orders along the Nile.' },
        { id: 'entry.world-history.caral-andean-urbanism', lessonId: 'lesson.caral.andean-urbanism', position: 4, required: true, framing: 'Follow two kinds of fiber from fishing nets on the coast to bags buried inside a mound.' },
        { id: 'entry.world-history.pyramids-and-state-labor', lessonId: 'lesson.egypt.pyramids-and-state-labor', position: 5, required: true, framing: 'Put a boat crew’s log beside a piece of wood. They keep time in different ways.' },
        { id: 'entry.world-history.indus-cities-and-signs', lessonId: 'lesson.indus.cities-and-signs', position: 6, required: true, framing: 'Follow water down a street, then try to make a fair trade with a stranger.' },
        { id: 'entry.world-history.kerma-and-nile-world', lessonId: 'lesson.nubia.kerma-and-nile-world', position: 7, required: true, framing: 'Track two objects across the Nile kingdoms, then look for the work that went on at home.' },
        { id: 'entry.world-history.akkadian-empire', lessonId: 'lesson.mesopotamia.akkadian-empire', position: 8, required: true, framing: 'Visit two towns where a king tried two different ways of staying in charge from far away.' },
        { id: 'entry.world-history.exchange-networks', lessonId: 'lesson.bronze-age.exchange-networks', position: 9, required: true, framing: 'Follow a load of tin through the hands of a family, a caravan and the people collecting taxes.' },
        { id: 'entry.world-history.steppe', lessonId: 'lesson.steppe.chariots-and-mobility', position: 10, required: true, framing: 'Start with a pair of empty pits and work back to the people who made and trained a team.' },
        { id: 'entry.world-history.law-and-kingship', lessonId: 'lesson.mesopotamia.law-and-kingship', position: 11, required: true, framing: 'Read a royal letter and try a case from the king’s stone.' },
        { id: 'entry.world-history.shang', lessonId: 'lesson.china.shang-bronze-and-writing', position: 12, required: true, framing: 'Follow Fu Hao’s name from bronze vessels to questions carved on bone.' },
        { id: 'entry.world-history.diplomacy', lessonId: 'lesson.bronze-age.diplomacy-and-rivalry', position: 13, required: true, framing: 'Read a murder complaint and a treaty to find out what an enemy could ask of a king he called his brother.' },
      ],
    },
    {
      id: 'chapter.world-history.iron-age-and-classical-foundations',
      title: 'Iron Age Societies and Classical Foundations',
      position: 2,
      entries: [
        { id: 'entry.world-history.olmec-world', lessonId: 'lesson.mesoamerica.olmec-world', position: 0, required: true, framing: "Follow a trail of jade to a gathering of stone people hidden under a floor in southern Mexico." },
        { id: 'entry.world-history.mediterranean-transmission', lessonId: 'lesson.alphabets.mediterranean-transmission', position: 1, required: true, framing: "Follow a letter across the Mediterranean and sound out a word about a dancer on a Greek jug." },
        { id: 'entry.world-history.zhou-mandate-and-order', lessonId: 'lesson.china.zhou-mandate-and-order', position: 2, required: true, framing: "Read a king’s orders inside a bronze pot and find the danger in his family’s story of victory." },
        { id: 'entry.world-history.empire-and-deportation', lessonId: 'lesson.assyria.empire-and-deportation', position: 3, required: true, framing: "Read a governor’s plea for help feeding 6,000 prisoners, then follow a family out of a captured city." },
        { id: 'entry.world-history.epic-law-and-public-argument', lessonId: 'lesson.greece.epic-law-and-public-argument', position: 4, required: true, framing: "Follow a rainbow from Homer’s battle scene to a traveling poet who challenged his stories about the gods." },
      ],
    },
    {
      "id": "chapter.world-history.continental-empires-and-belief-networks",
      "title": "Continental Empires and Belief Networks",
      "position": 3,
      "entries": [
        {
          "id": "entry.world-history.jesus-and-early-movement",
          "lessonId": "lesson.christianity.jesus-and-early-movement",
          "position": 0,
          "required": true,
          "framing": "How did a Jewish teacher from Galilee end up changing who ate together in a Greek city?"
        },
        {
          "id": "entry.world-history.aksum-red-sea",
          "lessonId": "lesson.africa.aksum-red-sea",
          "position": 1,
          "required": true,
          "framing": "How could a ruler high in the African hills send a message across the Red Sea?"
        },
        {
          "id": "entry.world-history.paper-numbers-and-administration",
          "lessonId": "lesson.knowledge.paper-numbers-and-administration",
          "position": 2,
          "required": true,
          "framing": "How do you send a complicated idea to someone you will never meet?"
        },
        {
          "id": "entry.world-history.classical-debate-logic-and-knowledge",
          "lessonId": "lesson.india.classical-debate-logic-and-knowledge",
          "position": 3,
          "required": true,
          "framing": "What makes a clue good enough to count as proof?"
        },
        {
          "id": "entry.world-history.frontier-empires",
          "lessonId": "lesson.iran-rome.frontier-empires",
          "position": 4,
          "required": true,
          "framing": "Why would people bury the inside of their own city wall?"
        },
        {
          "id": "entry.world-history.crisis-and-reconfiguration",
          "lessonId": "lesson.rome.crisis-and-reconfiguration",
          "position": 5,
          "required": true,
          "framing": "What exactly fell when Rome fell?"
        },
        {
          "id": "entry.world-history.classic-maya",
          "lessonId": "lesson.mesoamerica.classic-maya",
          "position": 6,
          "required": true,
          "framing": "When kings stop carving dates, what happens to the people who live around them?"
        },
        {
          "id": "entry.world-history.imperial-church",
          "lessonId": "lesson.christianity.imperial-church",
          "position": 7,
          "required": true,
          "framing": "How did emperors go from taking meeting places away to calling bishops together?"
        }
      ]
    },
    {
      "id": "chapter.world-history.religious-empires-and-regional-reconfiguration",
      "title": "Religious Empires and Regional Reconfiguration",
      "position": 4,
      "entries": [
        {
          "id": "entry.world-history.justinian-law-and-empire",
          "lessonId": "lesson.byzantium.justinian-law-and-empire",
          "position": 0,
          "required": true,
          "framing": "How much of an empire could Justinian put back together?"
        },
        {
          "id": "entry.world-history.origins-and-community",
          "lessonId": "lesson.islam.origins-and-community",
          "position": 1,
          "required": true,
          "framing": "Why did moving to Medina matter so much?"
        },
        {
          "id": "entry.world-history.monsoon-network",
          "lessonId": "lesson.indian-ocean.monsoon-network",
          "position": 2,
          "required": true,
          "framing": "Why might a sailor who made excellent time still have to wait months to go home?"
        },
        {
          "id": "entry.world-history.buddhism-and-court-state",
          "lessonId": "lesson.japan.buddhism-and-court-state",
          "position": 3,
          "required": true,
          "framing": "What did one enormous statue have to do with governing distant towns?"
        },
        {
          "id": "entry.world-history.tang-cosmopolitan-empire",
          "lessonId": "lesson.china.tang-cosmopolitan-empire",
          "position": 4,
          "required": true,
          "framing": "How did fashions from far away become the height of style in an imperial capital?"
        },
        {
          "id": "entry.world-history.expansion-and-governance",
          "lessonId": "lesson.caliphates.expansion-and-governance",
          "position": 5,
          "required": true,
          "framing": "How quickly can an empire change what people carry, what they pay and what they believe?"
        },
        {
          "id": "entry.world-history.ghana-and-sahara",
          "lessonId": "lesson.west-africa.ghana-and-sahara",
          "position": 6,
          "required": true,
          "framing": "How could a king grow rich on salt that somebody else dug up?"
        },
        {
          "id": "entry.world-history.abbasid-knowledge-networks",
          "lessonId": "lesson.baghdad.abbasid-knowledge-networks",
          "position": 7,
          "required": true,
          "framing": "How many people does it take to rescue one book?"
        },
        {
          "id": "entry.world-history.viking-mobility",
          "lessonId": "lesson.north-atlantic.viking-mobility",
          "position": 8,
          "required": true,
          "framing": "What could a ship carry across the Atlantic besides a crew?"
        },
        {
          "id": "entry.world-history.reason-revelation-and-law",
          "lessonId": "lesson.islam.reason-revelation-and-law",
          "position": 9,
          "required": true,
          "framing": "Does seeing the same thing happen again and again prove that it has to happen?"
        },
        {
          "id": "entry.world-history.khmer-water-and-power",
          "lessonId": "lesson.southeast-asia.khmer-water-and-power",
          "position": 10,
          "required": true,
          "framing": "Where did everyone who built and cared for the temples live?"
        }
      ]
    },
    {
      "id": "chapter.world-history.post-classical-networks-and-crises",
      "title": "Post-Classical Networks and Crises",
      "position": 5,
      "entries": [
        {
          "id": "entry.world-history.mississippian-cities",
          "lessonId": "lesson.north-america.mississippian-cities",
          "position": 0,
          "required": true,
          "framing": "Who fed the people building a city this big?"
        },
        {
          "id": "entry.world-history.song-commercial-revolution",
          "lessonId": "lesson.china.song-commercial-revolution",
          "position": 1,
          "required": true,
          "framing": "Why would a stranger hand over real goods for a piece of paper?"
        },
        {
          "id": "entry.world-history.song-neo-confucian-renewal",
          "lessonId": "lesson.china.song-neo-confucian-renewal",
          "position": 2,
          "required": true,
          "framing": "Can an exam tell whether you will be a good official?"
        },
        {
          "id": "entry.world-history.lords-churches-and-towns",
          "lessonId": "lesson.europe.lords-churches-and-towns",
          "position": 3,
          "required": true,
          "framing": "Who paid for market day before a single item had been sold?"
        },
        {
          "id": "entry.world-history.faith-reason-and-schools",
          "lessonId": "lesson.medieval.faith-reason-and-schools",
          "position": 4,
          "required": true,
          "framing": "Is believing something the same as being able to prove it?"
        },
        {
          "id": "entry.world-history.crusades-and-contact",
          "lessonId": "lesson.mediterranean.crusades-and-contact",
          "position": 5,
          "required": true,
          "framing": "How could people cross the battle lines to bargain while armies were still fighting?"
        },
        {
          "id": "entry.world-history.warrior-rule",
          "lessonId": "lesson.japan.warrior-rule",
          "position": 6,
          "required": true,
          "framing": "If three groups claimed rights over one farm, who could make a ruling stick?"
        },
        {
          "id": "entry.world-history.delhi-sultanate",
          "lessonId": "lesson.india.delhi-sultanate",
          "position": 7,
          "required": true,
          "framing": "Could moving the ruler bring a huge kingdom under control?"
        },
        {
          "id": "entry.world-history.conquest-and-exchange",
          "lessonId": "lesson.mongols.conquest-and-exchange",
          "position": 8,
          "required": true,
          "framing": "How did an army that wrecked cities make it easier for some people to travel?"
        },
        {
          "id": "entry.world-history.mali-and-mansa-musa",
          "lessonId": "lesson.west-africa.mali-and-mansa-musa",
          "position": 9,
          "required": true,
          "framing": "What else traveled with a king carrying gold across the Sahara?"
        },
        {
          "id": "entry.world-history.frontier-to-empire",
          "lessonId": "lesson.ottomans.frontier-to-empire",
          "position": 10,
          "required": true,
          "framing": "How did a small frontier ruling family gain the means to besiege such a well-defended city?"
        },
        {
          "id": "entry.world-history.tenochtitlan-and-tribute",
          "lessonId": "lesson.mesoamerica.tenochtitlan-and-tribute",
          "position": 11,
          "required": true,
          "framing": "How could so many people eat in a city built on a lake?"
        },
        {
          "id": "entry.world-history.black-death",
          "lessonId": "lesson.disease.black-death",
          "position": 12,
          "required": true,
          "framing": "Could a graveyard in Central Asia help explain deaths in Europe years later?"
        },
        {
          "id": "entry.world-history.ming-reconstruction-and-voyages",
          "lessonId": "lesson.china.ming-reconstruction-and-voyages",
          "position": 13,
          "required": true,
          "framing": "What made an animal from Africa such a powerful gift in China?"
        },
        {
          "id": "entry.world-history.inca-road-empire",
          "lessonId": "lesson.andes.inca-road-empire",
          "position": 14,
          "required": true,
          "framing": "How could potatoes grown in one mountain valley feed people far away months later?"
        }
      ]
    },
    {
      "id": "chapter.world-history.oceanic-contact-and-early-modern-empires",
      "title": "Oceanic Contact and Early Modern Empires",
      "position": 6,
      "entries": [
        {
          "id": "entry.world-history.african-and-asian-route-building",
          "lessonId": "lesson.oceans.african-and-asian-route-building",
          "position": 0,
          "required": true,
          "framing": "What good is capturing a harbor if the customers can sail away?"
        },
        {
          "id": "entry.world-history.print-revolution",
          "lessonId": "lesson.printing.print-revolution",
          "position": 1,
          "required": true,
          "framing": "If people already knew how to print with metal type, what changed in Europe?"
        },
        {
          "id": "entry.world-history.imperial-crossroads",
          "lessonId": "lesson.ottomans.imperial-crossroads",
          "position": 2,
          "required": true,
          "framing": "How did Ottoman rulers turn the traffic through their cities into lasting power?"
        },
        {
          "id": "entry.world-history.people-plants-pathogens",
          "lessonId": "lesson.columbian-exchange.people-plants-pathogens",
          "position": 3,
          "required": true,
          "framing": "Why did moving a plant sometimes mean forcing people to move too?"
        },
        {
          "id": "entry.world-history.slavery-system",
          "lessonId": "lesson.atlantic.slavery-system",
          "position": 4,
          "required": true,
          "framing": "How could people who helped run the trade lose control of whom it took?"
        },
        {
          "id": "entry.world-history.observation-and-cosmos",
          "lessonId": "lesson.science.observation-and-cosmos",
          "position": 5,
          "required": true,
          "framing": "Could a changing shape in the sky prove that Earth moves?"
        },
        {
          "id": "entry.world-history.safavid-state",
          "lessonId": "lesson.iran.safavid-state",
          "position": 6,
          "required": true,
          "framing": "Why would a ruler put worship, war and shopping in the same square?"
        },
        {
          "id": "entry.world-history.reformations",
          "lessonId": "lesson.christianity.reformations",
          "position": 7,
          "required": true,
          "framing": "How could people agree that something was wrong and still split a church?"
        },
        {
          "id": "entry.world-history.conquest-mexico",
          "lessonId": "lesson.americas.conquest-mexico",
          "position": 8,
          "required": true,
          "framing": "How did an army that had been driven out come back and take the city?"
        },
        {
          "id": "entry.world-history.conquest-andes",
          "lessonId": "lesson.americas.conquest-andes",
          "position": 9,
          "required": true,
          "framing": "How could a conquest supposedly won in one afternoon still be in doubt years later?"
        },
        {
          "id": "entry.world-history.mughal-empire",
          "lessonId": "lesson.india.mughal-empire",
          "position": 10,
          "required": true,
          "framing": "How did a harvest in a distant village help pay for an emperor’s armies and court?"
        },
        {
          "id": "entry.world-history.silver-and-manila-galleons",
          "lessonId": "lesson.global.silver-and-manila-galleons",
          "position": 11,
          "required": true,
          "framing": "Who actually connected the silver mines of the Americas with the workshops of China?"
        },
        {
          "id": "entry.world-history.tokugawa-order",
          "lessonId": "lesson.japan.tokugawa-order",
          "position": 12,
          "required": true,
          "framing": "How did a foreign company get its name onto a Japanese plate?"
        }
      ]
    },
    {
      "id": "chapter.world-history.states-science-and-atlantic-economies",
      "title": "States, Science, and Atlantic Economies",
      "position": 7,
      "entries": [
        {
          "id": "entry.world-history.land-empire",
          "lessonId": "lesson.russia.land-empire",
          "position": 0,
          "required": true,
          "framing": "What would a hunter have to do when the tsar demanded furs every year?"
        },
        {
          "id": "entry.world-history.experimental-networks",
          "lessonId": "lesson.science.experimental-networks",
          "position": 1,
          "required": true,
          "framing": "How could anyone tell whether a remarkable sight depended on one man’s eyes or his special lens?"
        },
        {
          "id": "entry.world-history.taxation-war-and-constitutions",
          "lessonId": "lesson.states.taxation-war-and-constitutions",
          "position": 2,
          "required": true,
          "framing": "Could a king collect money for defense after Parliament said no?"
        },
        {
          "id": "entry.world-history.states-and-atlantic-trade",
          "lessonId": "lesson.west-africa.states-and-atlantic-trade",
          "position": 3,
          "required": true,
          "framing": "Why did two kingdoms facing the same buyers make such different choices?"
        },
        {
          "id": "entry.world-history.qing-expansion",
          "lessonId": "lesson.china.qing-expansion",
          "position": 4,
          "required": true,
          "framing": "What if leaving the fields was the best way to stay alive?"
        },
        {
          "id": "entry.world-history.reason-rights-and-limits",
          "lessonId": "lesson.enlightenment.reason-rights-and-limits",
          "position": 5,
          "required": true,
          "framing": "What happens when people denied a right take the promise of that right seriously?"
        },
        {
          "id": "entry.world-history.seven-years-war",
          "lessonId": "lesson.global.seven-years-war",
          "position": 6,
          "required": true,
          "framing": "Why would a winner give up an island it fought to capture?"
        },
        {
          "id": "entry.world-history.revolution-and-constitution",
          "lessonId": "lesson.america.revolution-and-constitution",
          "position": 7,
          "required": true,
          "framing": "Who got to decide who would be represented in the new republic?"
        }
      ]
    },
    {
      "id": "chapter.world-history.revolutions-industry-and-emancipation",
      "title": "Revolutions, Industry, and Emancipation",
      "position": 8,
      "entries": [
        {
          "id": "entry.world-history.company-rule-and-rebellion",
          "lessonId": "lesson.india.company-rule-and-rebellion",
          "position": 0,
          "required": true,
          "framing": "How did a company that sold goods come to rule so much of India, then lose it?"
        },
        {
          "id": "entry.world-history.coal-steam-and-factories",
          "lessonId": "lesson.industry.coal-steam-and-factories",
          "position": 1,
          "required": true,
          "framing": "What made so many parts of a new way of working fit together here?"
        },
        {
          "id": "entry.world-history.land-and-dispossession",
          "lessonId": "lesson.settler-empires.land-and-dispossession",
          "position": 2,
          "required": true,
          "framing": "Who could make a boundary hold when newcomers wanted the land?"
        },
        {
          "id": "entry.world-history.revolution",
          "lessonId": "lesson.france.revolution",
          "position": 3,
          "required": true,
          "framing": "How did a king's money problem become a fight over who spoke for France?"
        },
        {
          "id": "entry.world-history.revolution-and-emancipation",
          "lessonId": "lesson.haiti.revolution-and-emancipation",
          "position": 4,
          "required": true,
          "framing": "Why did people who had already won freedom fight to create a country?"
        },
        {
          "id": "entry.world-history.vaccination-and-public-health",
          "lessonId": "lesson.health.vaccination-and-public-health",
          "position": 5,
          "required": true,
          "framing": "What would convince a family to trust a new way of stopping disease?"
        },
        {
          "id": "entry.world-history.war-law-and-empire",
          "lessonId": "lesson.napoleon.war-law-and-empire",
          "position": 6,
          "required": true,
          "framing": "What did a conquered kingdom get from Napoleon, and what did he expect back?"
        },
        {
          "id": "entry.world-history.factory-labor-and-capital",
          "lessonId": "lesson.industry.factory-labor-and-capital",
          "position": 7,
          "required": true,
          "framing": "How could a mill cut what a worker took home without changing her pay rate?"
        },
        {
          "id": "entry.world-history.independence",
          "lessonId": "lesson.latin-america.independence",
          "position": 8,
          "required": true,
          "framing": "How could people switch sides in a revolution and still keep their power?"
        },
        {
          "id": "entry.world-history.1848-and-new-politics",
          "lessonId": "lesson.nationalism.1848-and-new-politics",
          "position": 9,
          "required": true,
          "framing": "Why would a king refuse to become emperor?"
        },
        {
          "id": "entry.world-history.opium-war-and-treaty-system",
          "lessonId": "lesson.china.opium-war-and-treaty-system",
          "position": 10,
          "required": true,
          "framing": "How did a war over a drug change who could do business in Shanghai?"
        },
        {
          "id": "entry.world-history.taiping-and-qing-crisis",
          "lessonId": "lesson.china.taiping-and-qing-crisis",
          "position": 11,
          "required": true,
          "framing": "How did a fight over the future of China change who controlled its armies?"
        },
        {
          "id": "entry.world-history.meiji-transformation",
          "lessonId": "lesson.japan.meiji-transformation",
          "position": 12,
          "required": true,
          "framing": "Why would Japan's leaders want the technology of the navy pressing them to open their ports?"
        },
        {
          "id": "entry.world-history.civil-war-and-emancipation",
          "lessonId": "lesson.united-states.civil-war-and-emancipation",
          "position": 13,
          "required": true,
          "framing": "How could an order with so many exceptions help destroy slavery?"
        }
      ]
    },
    {
      "id": "chapter.world-history.mass-society-and-high-imperialism",
      "title": "Mass Society and High Imperialism",
      "position": 9,
      "entries": [
        {
          "id": "entry.world-history.fossil-energy-and-planetary-change",
          "lessonId": "lesson.environment.fossil-energy-and-planetary-change",
          "position": 0,
          "required": true,
          "framing": "How can we tell what happened to the coal after it went up a smokestack?"
        },
        {
          "id": "entry.world-history.womens-movements",
          "lessonId": "lesson.rights.womens-movements",
          "position": 1,
          "required": true,
          "framing": "How could people with no vote get a parliament to change its mind?"
        },
        {
          "id": "entry.world-history.rail-telegraph-and-canals",
          "lessonId": "lesson.networks.rail-telegraph-and-canals",
          "position": 2,
          "required": true,
          "framing": "How could news outrun a ship when both followed much the same route?"
        },
        {
          "id": "entry.world-history.urbanization-and-mass-migration",
          "lessonId": "lesson.society.urbanization-and-mass-migration",
          "position": 3,
          "required": true,
          "framing": "How do you keep a household together when an ocean runs through it?"
        },
        {
          "id": "entry.world-history.evolution-germs-and-modern-medicine",
          "lessonId": "lesson.science.evolution-germs-and-modern-medicine",
          "position": 4,
          "required": true,
          "framing": "What counts as proof when the change takes thousands of years, or when the cause is too small to see?"
        },
        {
          "id": "entry.world-history.labor-socialism-and-mass-parties",
          "lessonId": "lesson.politics.labor-socialism-and-mass-parties",
          "position": 5,
          "required": true,
          "framing": "If refusing to work failed, could winning an election change the bargain?"
        },
        {
          "id": "entry.world-history.steel-electricity-and-corporations",
          "lessonId": "lesson.industry.steel-electricity-and-corporations",
          "position": 6,
          "required": true,
          "framing": "What had to be built before a shopkeeper could simply switch on a light?"
        },
        {
          "id": "entry.world-history.high-imperial-rule",
          "lessonId": "lesson.imperialism.high-imperial-rule",
          "position": 7,
          "required": true,
          "framing": "How did demand for rubber far away come to decide how a village spent its time?"
        },
        {
          "id": "entry.world-history.african-resistance-and-state-change",
          "lessonId": "lesson.imperialism.african-resistance-and-state-change",
          "position": 8,
          "required": true,
          "framing": "What choices did African rulers have when a foreign government tried to take control?"
        },
        {
          "id": "entry.world-history.export-economies-and-revolution",
          "lessonId": "lesson.latin-america.export-economies-and-revolution",
          "position": 9,
          "required": true,
          "framing": "When exports boomed, who got to decide how Mexican land would be used?"
        },
        {
          "id": "entry.world-history.empire-and-resistance",
          "lessonId": "lesson.asia.empire-and-resistance",
          "position": 10,
          "required": true,
          "framing": "When an empire held the power, what could people do besides ask it to change?"
        },
        {
          "id": "entry.world-history.imperial-power",
          "lessonId": "lesson.japan.imperial-power",
          "position": 11,
          "required": true,
          "framing": "How could diplomats make decisions about Korea while Koreans were shut out?"
        },
        {
          "id": "entry.world-history.reform-republic-and-new-culture",
          "lessonId": "lesson.china.reform-republic-and-new-culture",
          "position": 12,
          "required": true,
          "framing": "What would it take to change more than the title of the person in charge?"
        }
      ]
    },
    {
      "id": "chapter.world-history.world-wars-and-competing-orders",
      "title": "World Wars and Competing Orders",
      "position": 10,
      "entries": [
        {
          "id": "entry.world-history.causes-and-crisis",
          "lessonId": "lesson.world-war-one.causes-and-crisis",
          "position": 0,
          "required": true,
          "framing": "How did two deaths in one city lead armies across Europe?"
        },
        {
          "id": "entry.world-history.global-industrial-war",
          "lessonId": "lesson.world-war-one.global-industrial-war",
          "position": 1,
          "required": true,
          "framing": "What had to travel halfway around the world to keep a line of trenches supplied?"
        },
        {
          "id": "entry.world-history.genocide-and-collapse",
          "lessonId": "lesson.ottoman.genocide-and-collapse",
          "position": 2,
          "required": true,
          "framing": "Why were Armenian families forced from their homes even far from the fighting?"
        },
        {
          "id": "entry.world-history.revolution-and-soviet-state",
          "lessonId": "lesson.russia.revolution-and-soviet-state",
          "position": 3,
          "required": true,
          "framing": "How did the people who brought down a tsar lose the chance to choose who ruled next?"
        },
        {
          "id": "entry.world-history.influenza-pandemic",
          "lessonId": "lesson.disease.influenza-pandemic",
          "position": 4,
          "required": true,
          "framing": "Why did neighboring islands suffer such different losses in the same pandemic?"
        },
        {
          "id": "entry.world-history.versailles-mandates-and-league",
          "lessonId": "lesson.postwar.versailles-mandates-and-league",
          "position": 5,
          "required": true,
          "framing": "Who got to decide where a country ended after the war?"
        },
        {
          "id": "entry.world-history.nationalism-between-wars",
          "lessonId": "lesson.anticolonial.nationalism-between-wars",
          "position": 6,
          "required": true,
          "framing": "How could people demand a say in their country's future when they could not get a seat at the table?"
        },
        {
          "id": "entry.world-history.fascism-nazism-and-stalinism",
          "lessonId": "lesson.dictatorships.fascism-nazism-and-stalinism",
          "position": 7,
          "required": true,
          "framing": "How did dictators make it dangerous to disagree, and what did each want people to believe?"
        },
        {
          "id": "entry.world-history.great-depression",
          "lessonId": "lesson.economy.great-depression",
          "position": 8,
          "required": true,
          "framing": "Why would closing every bank make people trust banks again?"
        },
        {
          "id": "entry.world-history.empire-and-war-in-china",
          "lessonId": "lesson.japan.empire-and-war-in-china",
          "position": 9,
          "required": true,
          "framing": "Why did the war reach Xia’s home years before Japan attacked Pearl Harbor?"
        },
        {
          "id": "entry.world-history.persecution-to-genocide",
          "lessonId": "lesson.holocaust.persecution-to-genocide",
          "position": 10,
          "required": true,
          "framing": "Why would people trapped in a ghetto spend precious time saving scraps of paper?"
        },
        {
          "id": "entry.world-history.global-war",
          "lessonId": "lesson.world-war-two.global-war",
          "position": 11,
          "required": true,
          "framing": "How did soldiers from West Africa end up fighting Japan in Asia?"
        },
        {
          "id": "entry.world-history.science-production-and-home-fronts",
          "lessonId": "lesson.world-war-two.science-production-and-home-fronts",
          "position": 12,
          "required": true,
          "framing": "How do you turn a discovery into enough medicine for an army?"
        },
        {
          "id": "entry.world-history.un-and-global-economic-order",
          "lessonId": "lesson.postwar.un-and-global-economic-order",
          "position": 13,
          "required": true,
          "framing": "How much power did a small country really get in the new United Nations?"
        }
      ]
    },
    {
      "id": "chapter.world-history.decolonization-and-an-interdependent-world",
      "title": "Decolonization and an Interdependent World",
      "position": 11,
      "entries": [
        {
          "id": "entry.world-history.green-revolution",
          "lessonId": "lesson.food.green-revolution",
          "position": 0,
          "required": true,
          "framing": "What else did a farmer need to make a bag of new seed pay off?"
        },
        {
          "id": "entry.world-history.computers-networks-and-web",
          "lessonId": "lesson.digital.computers-networks-and-web",
          "position": 1,
          "required": true,
          "framing": "How could a computer send a message twenty years before anyone invented the Web?"
        },
        {
          "id": "entry.world-history.revolution-and-peoples-republic",
          "lessonId": "lesson.china.revolution-and-peoples-republic",
          "position": 2,
          "required": true,
          "framing": "How did the government that won the war against Japan lose control of mainland China four years later?"
        },
        {
          "id": "entry.world-history.nuclear-bipolar-order",
          "lessonId": "lesson.cold-war.nuclear-bipolar-order",
          "position": 3,
          "required": true,
          "framing": "Why would governments risk so much to keep part of one city alive?"
        },
        {
          "id": "entry.world-history.division-and-war",
          "lessonId": "lesson.korea.division-and-war",
          "position": 4,
          "required": true,
          "framing": "Why did the war stop without putting Korea back together?"
        },
        {
          "id": "entry.world-history.asia-africa-and-caribbean",
          "lessonId": "lesson.decolonization.asia-africa-and-caribbean",
          "position": 5,
          "required": true,
          "framing": "Why did an election open the way to independence in Ghana while a war came first in Algeria?"
        },
        {
          "id": "entry.world-history.civil-rights-and-global-freedom-struggles",
          "lessonId": "lesson.rights.civil-rights-and-global-freedom-struggles",
          "position": 6,
          "required": true,
          "framing": "How did a protest about American bus travel end up at an Australian pool gate?"
        },
        {
          "id": "entry.world-history.vietnam-and-third-world",
          "lessonId": "lesson.cold-war.vietnam-and-third-world",
          "position": 7,
          "required": true,
          "framing": "How did a deal to end one war leave room for another?"
        },
        {
          "id": "entry.world-history.independence-and-partition",
          "lessonId": "lesson.south-asia.independence-and-partition",
          "position": 8,
          "required": true,
          "framing": "How could a family become refugees without ever moving house first?"
        },
        {
          "id": "entry.world-history.apartheid-ends",
          "lessonId": "lesson.south-africa.apartheid-ends",
          "position": 9,
          "required": true,
          "framing": "Why did it take so long for most South Africans to get a vote in their own government?"
        },
        {
          "id": "entry.world-history.maoist-transformation-and-cultural-revolution",
          "lessonId": "lesson.china.maoist-transformation-and-cultural-revolution",
          "position": 10,
          "required": true,
          "framing": "What happens when the people setting a village’s food quota believe a harvest that never happened?"
        },
        {
          "id": "entry.world-history.modern-environmentalism",
          "lessonId": "lesson.environment.modern-environmentalism",
          "position": 11,
          "required": true,
          "framing": "How do you spot a lasting change in a line that keeps going up and down?"
        },
        {
          "id": "entry.world-history.space-race-and-earth-view",
          "lessonId": "lesson.space.space-race-and-earth-view",
          "position": 12,
          "required": true,
          "framing": "How did a race to show who had the strongest rockets give us a new view of home?"
        },
        {
          "id": "entry.world-history.cuban-missile-crisis",
          "lessonId": "lesson.cold-war.cuban-missile-crisis",
          "position": 13,
          "required": true,
          "framing": "What did each side give up to keep a crisis from becoming a nuclear war?"
        },
        {
          "id": "entry.world-history.production-finance-and-inequality",
          "lessonId": "lesson.globalization.production-finance-and-inequality",
          "position": 14,
          "required": true,
          "framing": "How could a factory buy cloth with an order for shirts it hadn’t sewn yet?"
        },
        {
          "id": "entry.world-history.1989-and-soviet-collapse",
          "lessonId": "lesson.cold-war.1989-and-soviet-collapse",
          "position": 15,
          "required": true,
          "framing": "Did the Soviet Union end the night the Berlin Wall opened?"
        },
        {
          "id": "entry.world-history.hiv-aids-pandemic",
          "lessonId": "lesson.health.hiv-aids-pandemic",
          "position": 16,
          "required": true,
          "framing": "How can a treatment exist for years before people who need it can get it?"
        },
        {
          "id": "entry.world-history.climate-crisis-and-global-response",
          "lessonId": "lesson.climate.climate-crisis-and-global-response",
          "position": 17,
          "required": true,
          "framing": "Could the Sun and volcanoes explain the warming on their own?"
        },
        {
          "id": "entry.world-history.global-financial-crisis",
          "lessonId": "lesson.economy.global-financial-crisis",
          "position": 18,
          "required": true,
          "framing": "How could missed house payments on one side of the Atlantic put a bank on the other side in danger?"
        }
      ]
    },
  ],
};
