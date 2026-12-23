import type { ChronosContentBundle } from '../../../content/assemble';
import { worldSpineRoadmap, type WorldSpineChapter } from '../../../content/world-spine/roadmap';
import type { Journey, Lesson } from '../contracts';
import type { JourneyProgressSummary } from '../../learn/progress';
import { isLessonOpenable } from '../../config/runtimeFlags';
import { resolveWorldSpineAccess } from './worldSpine';
import { selectJourneyNextAction } from './state';

type Summaries = Record<string, JourneyProgressSummary>;
type Access = { accessible: boolean; label: string; steps: Lesson[] };

// Resolve the entire path against a private copy of progress. Never start a
// lesson, unlock it, or claim success just because somebody saw a preview.
export function discoveryAccess(
  content: Pick<ChronosContentBundle, 'lessons'>,
  summaries: Summaries,
  lessonId: string,
  chapters: readonly WorldSpineChapter[] = worldSpineRoadmap,
): Access {
  const { lessons } = content;
  const access = resolveWorldSpineAccess(chapters, lessons, summaries, lessonId);
  if (access.accessible) {
    const progress = summaries[lessonId];
    return { accessible: true, label: progress?.status === 'completed' ? 'Revisit' : progress?.started ? 'Continue' : 'Open now', steps: [] };
  }
  const planned = { ...summaries };
  const visiting = new Set<string>();
  const steps: Lesson[] = [];
  const visit = (id: string): boolean => {
    const lesson = lessons.find(item => item.id === id && isLessonOpenable(item));
    if (!lesson || visiting.has(id)) return false;
    visiting.add(id);
    let check = resolveWorldSpineAccess(chapters, lessons, planned, id);
    while (!check.accessible) {
      if (!check.blockerId || !visit(check.blockerId)) return false;
      check = resolveWorldSpineAccess(chapters, lessons, planned, id);
    }
    if (id !== lessonId) {
      steps.push(lesson);
      planned[id] = { lessonId: id, status: 'completed' };
    }
    return true;
  };
  if (!visit(lessonId) || !steps.length) return { accessible: false, label: 'Preview only', steps: [] };
  const label = steps.length === 1 ? 'Preview · Finish ' + steps[0].title + ' first' : 'Preview · ' + steps.length + ' lessons first';
  return { accessible: false, label, steps };
}

export const lessonPath = (lessonId: string, toward?: string) =>
  '/learn/' + encodeURIComponent(lessonId) + (toward && toward !== lessonId ? '?toward=' + encodeURIComponent(toward) : '');

// Follow an explicit detour only when the current lesson really is the next
// prerequisite of this published target. Query parameters never grant access.
export function continuation(journey: Journey, content: ChronosContentBundle, summaries: Summaries, current: string, toward?: string | null) {
  const finished: Summaries = { ...summaries, [current]: { lessonId: current, status: 'completed' } };
  const goal = toward && journey.kind === 'world-history'
    ? content.lessons.find(lesson => lesson.id === toward && lesson.status === 'published' && lesson.id !== current)
    : undefined;
  if (goal && summaries[goal.id]?.status !== 'completed') {
    const before = { ...summaries };
    delete before[current];
    const path = discoveryAccess(content, before, goal.id).steps;
    if (path[0]?.id === current) {
      const target = discoveryAccess(content, finished, goal.id);
      if (target.accessible) return { lesson: goal, goal };
      if (target.steps.length) return { lesson: target.steps[0], goal };
    }
  }
  const action = selectJourneyNextAction(journey, content.lessons, finished, current);
  return { lesson: action.kind === 'lesson' ? content.lessons.find(item => item.id === action.lessonId) : undefined, goal: undefined };
}
