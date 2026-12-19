import type { Journey } from '../../src/domains/contracts';

export const worldHistoryJourney: Journey = {
  id: 'journey.world-history',
  title: 'World History',
  kind: 'world-history',
  status: 'published',
  learnerPromise: 'Build a clear chronological map of how human societies changed.',
  openingQuestion: 'How did people create new ways to live together across time and place?',
  description: 'The primary chronological journey through reviewed turning points in world history.',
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
        { id: 'entry.world-history.homo-sapiens-origins', lessonId: 'lesson.humans.homo-sapiens-origins', position: 0, required: true, framing: 'Start where the evidence starts, and find out why there is no single birthplace to point to' },
        { id: 'entry.world-history.migrations-and-interbreeding', lessonId: 'lesson.humans.migrations-and-interbreeding', position: 1, required: true, framing: 'Follow some connected African populations beyond the continent and ask what happened when they met other humans' },
        { id: 'entry.world-history.sahul-crossing', lessonId: 'lesson.humans.sahul-crossing', position: 2, required: true, framing: 'Cross open water and ask what planning could support early settlement in Sahul' },
        { id: 'entry.world-history.multiple-origins', lessonId: 'lesson.farming.multiple-origins', position: 3, required: true, framing: 'Before zooming into one settlement, see how farming began independently in more than one part of the world' },
        { id: 'entry.world-history.farming', lessonId: 'lesson.farming.settlements', position: 4, required: true, framing: 'Read one settlement to see how stored food changed the work and choices of staying' },
        { id: 'entry.world-history.animals-herding', lessonId: 'lesson.animals.domestication-and-pastoralism', position: 5, required: true, framing: 'Follow animals from hunted prey to managed herds, and see why moving with them became a way of life of its own' },
      ],
    },
    {
      id: 'chapter.world-history.cities-and-states',
      title: 'Cities, States, and Bronze Age Networks',
      position: 1,
      entries: [
        { id: 'entry.world-history.wheels-metals-and-work', lessonId: 'lesson.technology.wheels-metals-and-work', position: 0, required: true, framing: 'Follow a copper axe and a wooden wheel to see the many skills, materials and animals two new technologies needed' },
        { id: 'entry.world-history.uruk', lessonId: 'lesson.uruk.first-city', position: 1, required: true, framing: 'How city life changed human coordination' },
        { id: 'entry.world-history.writing', lessonId: 'lesson.writing.early-systems', position: 2, required: true, framing: 'How durable records changed coordination' },
        { id: 'entry.world-history.egypt-nile-state', lessonId: 'lesson.egypt.nile-state', position: 3, required: true, framing: 'How a river corridor, administration, and royal claims became part of an early territorial state' },
        { id: 'entry.world-history.caral-andean-urbanism', lessonId: 'lesson.caral.andean-urbanism', position: 4, required: true, framing: 'See how urban life took shape on Peru’s desert coast without pottery, metal, or writing' },
        { id: 'entry.world-history.pyramids-and-state-labor', lessonId: 'lesson.egypt.pyramids-and-state-labor', position: 5, required: true, framing: 'Test how dates, inscriptions, scans, objects, and ancient accounts support different parts of a monument’s history' },
        { id: 'entry.world-history.indus-cities-and-signs', lessonId: 'lesson.indus.cities-and-signs', position: 6, required: true, framing: 'Use water systems, shared measures and seals to explain urban coordination while the inscriptions remain unread' },
        { id: 'entry.world-history.kerma-and-nile-world', lessonId: 'lesson.nubia.kerma-and-nile-world', position: 7, required: true, framing: 'Return to the Nile and see how food, skilled work and organized labor supported Kerma’s own kingdom' },
        { id: 'entry.world-history.akkadian-empire', lessonId: 'lesson.mesopotamia.akkadian-empire', position: 8, required: true, framing: 'Ask how Akkadian rulers won cities and tried to keep power across different communities' },
        { id: 'entry.world-history.exchange-networks', lessonId: 'lesson.bronze-age.exchange-networks', position: 9, required: true, framing: 'Follow tin by donkey caravan and by ship to see who made long-distance trade work' },
        { id: 'entry.world-history.steppe', lessonId: 'lesson.steppe.chariots-and-mobility', position: 10, required: true, framing: 'From the donkeys that carried tin to the horses that carried kings, meet the people who made a chariot ride possible' },
        { id: 'entry.world-history.law-and-kingship', lessonId: 'lesson.mesopotamia.law-and-kingship', position: 11, required: true, framing: 'See how Hammurabi turned a small kingdom into the most powerful in the land, then ran it with letters and laws carved in stone' },
        { id: 'entry.world-history.shang', lessonId: 'lesson.china.shang-bronze-and-writing', position: 12, required: true, framing: 'Follow the name inside two bronze owls to a royal family that asked its ancestors for help' },
        { id: 'entry.world-history.diplomacy', lessonId: 'lesson.bronze-age.diplomacy-and-rivalry', position: 13, required: true, framing: 'While Shang kings kept records on bone, rulers far to the west wrote to one another on clay. Find out what one king could ask of another.' },
      ],
    },
  ],
};
