import { z } from 'zod';
import type { ChronosContentBundle } from '../../content/assemble';

export type Theory = { id: string; label: string; claim: string; challenge: string };
export type Exhibit = {
  id: string; title: string; place: string; date: string; kind: string;
  lessonId: string; mediaId?: string; caption: string; secondMediaId?: string; secondCaption?: string;
  observation: string; question: string; interpretation: string; limit: string; sourceIds: readonly string[];
};
export type Investigation = {
  id: string; title: string; period: string; opening: string; openingMediaId: string;
  openingSourceIds: readonly string[]; theories: readonly Theory[]; exhibits: readonly Exhibit[]; conclusion: string;
};

export const hostLesson = 'lesson.bronze-age.transformation';
export const caseHref = '/learn/' + hostLesson + '?study=bronze-age';
export function canInvestigate(data: Investigation, content: Pick<ChronosContentBundle, 'lessons' | 'media' | 'sources'>) {
  const published = new Set(content.lessons.filter(l => l.status === 'published').map(l => l.id));
  const media = new Set(content.media.filter(m => m.reviewStatus === 'approved').map(m => m.id));
  const sources = new Set(content.sources.map(s => s.id));
  const cited = (ids: readonly string[]) => ids.length > 0 && ids.every(id => sources.has(id));
  return published.has(hostLesson) && media.has(data.openingMediaId) && cited(data.openingSourceIds) &&
    data.exhibits.every(item => published.has(item.lessonId) && cited(item.sourceIds) &&
      (!item.mediaId || media.has(item.mediaId)) && (!item.secondMediaId || media.has(item.secondMediaId)));
}

export const confidenceLevels = ['Tentative', 'Fairly sure', 'Very sure'] as const;
export const verdicts = ['Supports', 'Challenges', 'Inconclusive'] as const;
const evidenceNote = z.object({ verdict: z.enum(verdicts).optional(), note: z.string().max(800) });
export type EvidenceNote = z.infer<typeof evidenceNote>;
const position = z.object({ theory: z.string(), confidence: z.enum(confidenceLevels) });
export type Position = z.infer<typeof position>;
const finding = position.extend({ text: z.string().max(2400), cited: z.array(z.string()) });
const record = z.object({
  first: position.optional(),
  evidence: z.record(z.string(), evidenceNote),
  draft: finding.optional(),
  history: z.array(finding),
});
export type Notebook = z.infer<typeof record>;
export type Finding = z.infer<typeof finding>;
export const emptyNotebook = (): Notebook => ({ evidence: {}, history: [] });
export function canFinish(data: Investigation, book: Notebook, answer: Finding) {
  return !!book.first && !!answer.text.trim() &&
    (answer.theory === 'combined' || data.theories.some(t => t.id === answer.theory)) &&
    data.exhibits.every(e => !!book.evidence[e.id]?.verdict) &&
    new Set(answer.cited).size >= 2 && answer.cited.every(id => data.exhibits.some(e => e.id === id));
}

// Each profile has its own draft. Never include writing or learner IDs in navigation URLs.
export const notebookKey = (data: Investigation, profile: string) =>
  'chronos.investigation.v1.' + data.id + '.' + profile;
export function decodeNotebook(data: Investigation, raw: string | null): Notebook {
  if (!raw) return emptyNotebook();
  const parsed = record.safeParse(JSON.parse(raw));
  if (!parsed.success) throw Error('Unreadable notes');
  const book = parsed.data;
  if ((book.first && !data.theories.some(item => item.id === book.first?.theory)) ||
    Object.keys(book.evidence).some(id => !data.exhibits.some(e => e.id === id)) ||
    book.history.some(h => !canFinish(data, book, h))) throw Error('Different investigation version');
  return book;
}
export function stageFor(data: Investigation, book: Notebook, requested: string) {
  if (!book.first) return 'opening';
  if (requested === 'opening' || requested === 'board' || data.exhibits.some(e => e.id === requested)) return requested;
  const ready = data.exhibits.every(e => !!book.evidence[e.id]?.verdict);
  if (requested === 'write') return ready ? 'write' : 'board';
  if (book.history.length && (requested === 'result' || !book.draft)) return 'result';
  return ready ? 'write' : data.exhibits.find(e => !book.evidence[e.id]?.verdict)!.id;
}
