import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { cards, lessons, prompts, media, chronosContent } from '../../content/chronos';
import { chronosPrototypeReviews } from '../../content/prototype-reviews';
import { validateLessonGate } from './gate-validation';

const digest = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');
const imageChecks: Array<{ id: string; master: string; source: string; fallback: string; path: string }> = [];
const implementationErrors: string[] = [];
const releaseChecks: Record<string,string[]> = {};
const manifest: { assets: { id: string; source: { sha256: string } }[] } =
  JSON.parse(await readFile('media/manifests/chronos-release.json','utf8'));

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
  const review = chronosPrototypeReviews.find(item => item.lessonId === lesson.id);
  assert(review, key + 'review');
  const note = await readFile(review.researchNotePath, 'utf8');
  const master = await readFile('docs/research/art/wh' + n + '-hero.png');
  const objectId = createHash('sha1').update('blob ' + master.length + '\0').update(master).digest('hex');
  assert(note.includes('Git blob ' + objectId + '.'), key + 'master differs from the recorded Git object');
  const source = await readFile('public/images/wh' + n + '/hero.jpg');
  const sourceHash = digest(source);
  assert.equal(manifest.assets.find(asset => asset.id === image.id)?.source.sha256, sourceHash, key + 'web copy');
  imageChecks.push({id: image.id, master: digest(master), source: sourceHash, fallback: digest(bytes), path: fallback.path});
  const input = { bundle: chronosContent, prototypeReviews: chronosPrototypeReviews,
    lessonId: lesson.id, notePath: review.researchNotePath };
  const implementation = validateLessonGate({ ...input, gate:'implementation' });
  implementationErrors.push(...implementation.errors);
  // Diagnose remaining release work without signing off on sources, rights or publication.
  releaseChecks[lesson.id] = validateLessonGate({ ...input, gate:'release' }).errors;
  const meta = await sharp(bytes).metadata();
  assert.equal(meta.width, fallback.width);
  assert.equal(meta.height, fallback.height);
  assert(variants.some(item => item.sha256 === digest(bytes)), key + 'checksum');
  for (const width of [390,1366]) {
    const cropBuffer = await sharp(bytes).resize(width, Math.round(width / (width < 600 ? 1.65 : 2.35)), {fit:'cover'}).toBuffer();
    const crop = await sharp(cropBuffer).stats();
    assert(crop.channels.some(channel => channel.stdev > 5), key + 'blank image');
  }
}
console.log('Checked stories, investigations, cards, questions and image files for ' + ids.length + ' illustrated drafts.');
await mkdir('tmp', {recursive:true});
await writeFile('tmp/illustrated-image-checks.json', JSON.stringify(imageChecks, null, 2) + '\n');
await writeFile('tmp/illustrated-release-checks.json', JSON.stringify(releaseChecks, null, 2) + '\n');
const remaining = Object.values(releaseChecks).flat();
console.log('Draft release diagnostics', JSON.stringify({
  lessonsWithOpenChecks: Object.values(releaseChecks).filter(errors => errors.length).length,
  sources: remaining.filter(error => error.includes(': source ')).length,
  claims: remaining.filter(error => error.includes(': claim ')).length,
  images: remaining.filter(error => error.includes('lacks approved provenance')).length,
  total: remaining.length,
}));
if (implementationErrors.length) {
  console.error(implementationErrors.slice(0,12).join('\n'));
  throw Error(implementationErrors.length + ' implementation errors');
}
console.log('Implementation gate passed for ' + ids.length + ' illustrated lessons.');
