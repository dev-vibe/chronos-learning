// Prints the learner-facing text of one lesson, in page order, for the
// Stage 14C kid read in docs/content/lesson-creation-runbook.md.
// Leaves out everything a learner never reads: IDs, purposes, claims,
// sources, alt text, explanations and (unless --feedback) option feedback.
import { chronosContent } from '../../content/chronos';
import type { LessonModule, UnderstandingPrompt } from '../../src/domains/contracts';
import { featuredTermGroups, stripTermMarkup, termKindLabels } from '../../src/domains/lessonTerms';
import { lessonGuesses } from '../../src/domains/guesses';
import { argumentValue, hasFlag } from './arguments';

const args = process.argv.slice(2);
const lessonId = argumentValue(args, 'lesson');
const withFeedback = hasFlag(args, 'feedback');
const storyOnly = hasFlag(args, 'story-only');
if (!lessonId || (storyOnly && withFeedback)) {
  console.error('Usage: npm run lesson:kid-read -- --lesson <lesson-id> [--story-only | --feedback]');
  process.exit(2);
}

const lesson = chronosContent.lessons.find((candidate) => candidate.id === lessonId);
if (!lesson) {
  console.error(`No lesson with ID ${lessonId}.`);
  process.exit(1);
}

const promptsById = new Map(chronosContent.prompts.map((prompt) => [prompt.id, prompt]));
const out: string[] = [];
// Term markup ([[stele]]) reads as plain text; the definitions are printed at the end.
const line = (text = '') => out.push(stripTermMarkup(text));
// The question appears in place; its choices and hint are printed at the end,
// so a reader says what each question asks before seeing them (in the app the
// hint stays hidden until the learner opens it).
const asked: UnderstandingPrompt[] = [];

const writePrompt = (prompt: UnderstandingPrompt) => {
  asked.push(prompt);
  line();
  line(`Question ${asked.length}: ${prompt.question}`);
  line(prompt.kind === 'supported-selection' ? '  (multiple choice: the choices are at the end)' : '  (written answer)');
};

const writeChoicesAndHints = () => {
  if (!asked.length) return;
  line();
  line('## Choices and hints (look only after saying what each question asks)');
  asked.forEach((prompt, index) => {
    line();
    line(`Question ${index + 1}`);
    if (prompt.kind === 'supported-selection') {
      prompt.options.forEach((option, optionIndex) => line(`  ${String.fromCharCode(65 + optionIndex)}) ${option.label}`));
    } else {
      line('  [Answer box]');
    }
    if (prompt.hint) line(`  Hint (hidden until opened): ${prompt.hint}`);
    if (withFeedback && prompt.kind === 'supported-selection') {
      line('  Feedback shown after picking each choice:');
      prompt.options.forEach((option, optionIndex) => line(`    ${String.fromCharCode(65 + optionIndex)}) ${option.feedback ?? '(none)'}`));
    }
  });
};

// The guess is shown again, in the learner's own words, where the lesson answers it.
const guessPayoffs = new Map(lessonGuesses(lesson).map((guess) => [guess.payoffModuleId, guess]));
const writePayoff = (id: string) => { if (guessPayoffs.has(id)) line('[You guessed: <the learner’s guess>]'); };

const notes = (items: { label?: string; detail?: string }[] | undefined) => items?.forEach((item) => line(`- ${item.label}: ${item.detail}`));

const writeModule = (module: LessonModule) => {
  switch (module.type) {
    case 'prose':
      line(module.body);
      break;
    case 'knowledge':
      line(`[${module.eyebrow}]`);
      line(module.body);
      notes(module.items);
      break;
    case 'scene':
      line(`[Picture] ${module.title}`);
      line(module.body);
      notes(module.hotspots);
      break;
    case 'evidence':
      line(`[Picture: ${module.artifactLabel}] ${module.title}`);
      line(module.body);
      notes(module.lookHere);
      if (module.scaleNote) line(`About this picture: ${module.scaleNote}`);
      if (module.comparison) line(`- ${module.comparison.label}: ${module.comparison.detail}`);
      break;
    case 'historical-map':
      line(`[Map: ${module.eyebrow}] ${module.title}`);
      line(module.body);
      notes(module.lookHere);
      break;
    case 'prompt': {
      const prompt = promptsById.get(module.promptId);
      if (prompt) writePrompt(prompt);
      break;
    }
    case 'guess':
      line(`Guess before reading: ${module.question}`);
      line(module.sentenceStarter ? `  [Short answer box, starting “${module.sentenceStarter}”] [Save my guess]` : '  [Short answer box] [Save my guess]');
      line('  (not graded; the rest of the lesson appears only after the learner saves a guess)');
      break;
  }
  writePayoff(module.id);
  line();
};

line(`# ${lesson.title}`);
line(`${lesson.masthead} · ${lesson.place} · ${lesson.chronology.display}`);
line(lesson.significance);
if (lesson.heroCaption) line(lesson.heroCaption);
const featured = featuredTermGroups(lesson.terms);
const writeFeatured = () => {
  if (!featured.length) return;
  line();
  line('## People, places and words');
  for (const group of featured) line(`${group.label}: ${group.terms.map((term) => `${term.label} (${term.gloss})`).join('; ')}`);
};
if (lesson.orientationPlacement !== 'after-opening') writeFeatured();
for (const section of lesson.sections) {
  // Keep opening guesses and their payoffs, but withhold all assessment cues.
  const modules = storyOnly ? section.modules.filter((module) => module.type !== 'prompt') : section.modules;
  if (storyOnly && !modules.length) continue;
  line();
  line(`## ${section.heading}`);
  modules.forEach(writeModule);
  writePayoff(section.id);
  if (lesson.orientationPlacement === 'after-opening' && section === lesson.sections[0]) writeFeatured();
}
writeChoicesAndHints();
if (!storyOnly && lesson.terms?.length) {
  line();
  line('## Word boxes (shown when a learner taps a marked word)');
  for (const term of lesson.terms) line(`- ${term.label} (${termKindLabels[term.kind]}): ${term.definition}`);
}

console.log(out.join('\n').replace(/\n{3,}/g, '\n\n'));
