import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { cards, lessons, prompts, media } from '../../content/chronos';

const ids: number[] = JSON.parse(await readFile('docs/research/world-history-openings.json','utf8'));
assert.equal(ids.length, new Set(ids).size);
for (const n of ids) {
  const key = 'wh' + n + '.';
  const lesson = lessons.find(item => item.heroMediaId === 'media.' + key + 'hero');
  assert(lesson && lesson.status === 'draft', key + 'draft');
  const cardsHere = cards.filter(item => item.unlockLessonId === lesson.id);
  assert.equal(cardsHere.length, 1, key + 'card count');
  assert.equal(cardsHere[0].mediaId, lesson.heroMediaId);
  assert(cardsHere[0].facts.length === 4 && cardsHere[0].recallPrompt, key + 'card facts');
  const modules = lesson.sections.flatMap(section => section.modules);
  const puzzle = modules.find(item => item.id === 'module.' + key + 'evidence');
  assert(puzzle?.type === 'knowledge' && puzzle.items.length >= 2, key + 'evidence');
  assert(modules.some(item => item.id === 'module.' + key + 'finding'), key + 'payoff');
  assert.equal(lesson.promptIds.length, 2);
  for (const id of lesson.promptIds) {
    const prompt = prompts.find(item => item.id === id);
    assert(prompt?.required && prompt.lessonId === lesson.id, id);
    assert(modules.some(item => item.type === 'prompt' && item.promptId === id), id);
    if (prompt.kind === 'supported-selection') assert(prompt.options.some(option => option.id === prompt.bestOptionId), id);
  }
  const image = media.find(item => item.id === lesson.heroMediaId);
  assert(image && image.locator.provider === 'object-storage' && image.alt && lesson.heroCaption, key + 'media');
  const {fallback,variants} = image.locator;
  assert(fallback);
  const bytes = await readFile('public' + fallback.path);
  const meta = await sharp(bytes).metadata();
  assert.equal(meta.width, fallback.width);
  assert.equal(meta.height, fallback.height);
  assert(variants.some(item => item.sha256 === createHash('sha256').update(bytes).digest('hex')), key + 'checksum');
  for (const width of [390,1366]) {
    const cropBuffer = await sharp(bytes).resize(width, Math.round(width / (width < 600 ? 1.65 : 2.35)), {fit:'cover'}).toBuffer();
    const crop = await sharp(cropBuffer).stats();
    assert(crop.channels.some(channel => channel.stdev > 5), key + 'blank image');
  }
}
console.log('Checked stories, investigations, cards, questions and image files for ' + ids.length + ' illustrated drafts.');
