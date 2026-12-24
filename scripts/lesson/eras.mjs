// Read-only dispatch inventory. The live PR reconciliation happens before claiming.
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';

const args = process.argv.slice(2);
const wanted = args.filter(word => word !== '--json');
const queue = await readFile('docs/content/lesson-production-queue.md', 'utf8');
const rows = new Map();
for (const line of queue.split(/\r?\n/)) {
  if (!/^\|\s*\d+\s*\|/.test(line)) continue;
  const [order, lesson, spine, brief, dependency, state] = line.split('|').slice(1).map(s => s.trim());
  const id = lesson.match(/^`(lesson\.[^`]+)`/)?.[1];
  if (!id || rows.has(id) || !/^\d+$/.test(spine) || !state) throw Error('Check queue row ' + line);
  rows.set(id, { priority: Number(order), spine: Number(spine), brief, dependency, state: state.replaceAll('`', '') });
}

const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true }, appType: 'custom',
});
try {
  const { worldSpineRoadmap } = await server.ssrLoadModule('/content/world-spine/roadmap.ts');
  const { lessons } = await server.ssrLoadModule('/content/chronos.ts');
  const published = new Set(Object.values(lessons).filter(l => l.status === 'published').map(l => l.id));
  const seen = new Set();
  const chapters = worldSpineRoadmap.map(({ id, title, nodes }) => ({
    id, title, lessons: nodes.map(node => {
      const row = rows.get(node.id);
      if (seen.has(node.id) || (row && row.spine !== node.order)) throw Error('Check roster match for ' + node.id);
      seen.add(node.id);
      if (!row && !published.has(node.id)) throw Error('Missing queue row for ' + node.id);
      return { number: node.order, id: node.id, title: node.title, priority: row?.priority ?? null,
        state: published.has(node.id) ? 'Published' : row.state,
        dependency: row?.dependency ?? '', brief: row?.brief ?? '' };
    }),
  }));
  for (const id of rows.keys()) if (!seen.has(id)) throw Error('No roadmap match for ' + id);
  for (const id of wanted) if (!chapters.some(c => c.id === id)) throw Error('Unknown era ' + id);
  const selected = chapters.filter(c => !wanted.length || wanted.includes(c.id));
  if (args.includes('--json')) console.log(JSON.stringify(selected, null, 2));
  else {
    console.log('Local inventory only. Reconcile open and unmerged PRs and check dependencies before dispatch.');
    for (const chapter of selected) {
      console.log('\n' + chapter.id, chapter.title, '(' + chapter.lessons.length + ')');
      for (const lesson of chapter.lessons) {
        console.log(' ', lesson.number, lesson.state, lesson.title,
          lesson.state !== 'Published' && lesson.dependency !== '—' ? '· ' + lesson.dependency : '');
      }
    }
  }
} finally {
  await server.close();
}
