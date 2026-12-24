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
      id: 'chapter.world-history.continental-empires-and-belief-networks',
      title: 'Continental Empires and Belief Networks',
      position: 3,
      entries: [
        { id: 'entry.world-history.teotihuacan-metropolis', lessonId: 'lesson.mesoamerica.teotihuacan-metropolis', position: 0, required: true, framing: "While emperors ruled Rome, people across the Atlantic were building Teotihuacan. Walk its great avenue from the pyramids to a blade maker’s home." },
      ],
    },
  ],
};
