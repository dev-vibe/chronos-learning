import React, { useState } from 'react';
import { chronosContent } from '../../content/chronos';
import type { Lesson } from '../domains/contracts';
import { EvidenceViewer } from './EvidenceViewer';
import { ResponsiveMedia } from './ResponsiveMedia';
import './first-tablets.css';

// A short, optional comparison of two existing sources, not another lesson
// or submission. Only these two published objects can be viewed in this mode.
const stops = [
  {
    id: 'lesson.uruk.first-city',
    module: 'module.uruk.tablet-evidence',
    title: 'Could a lump of clay settle a dispute?',
    story: 'Imagine a worker in Uruk says the storehouse still owes her grain. The keeper says she already took it. You have a clay record. What would you need to find on it?',
    clue: 'Look for the impressions in the clay. Someone took the trouble to leave a record. What could a number tell you?',
    choices: [
      ['How much grain was counted', 'A quantity could help you check the amount. You still need a way to connect that amount to this worker.'],
      ['Who took the grain home', 'A number alone can’t identify a person. What else would you need to see beside it?'],
    ],
  },
  {
    id: 'lesson.writing.early-systems',
    module: 'module.writing.tablet-evidence',
    title: 'Did the worker get her grain?',
    story: 'Here’s a different record. The round impressions near the top stand for numbers. Below the boxes you can see part of a picture made with a seal. Which claim could you defend?',
    clue: 'The Metropolitan Museum of Art interprets this as a record of grain distributed by a large temple. No verb on the tablet tells us who gave what to whom.',
    choices: [
      ['This proves the worker was paid.', 'Which mark names our worker? We invented her dispute. A record about grain can’t settle her particular case.'],
      ['The tablet records amounts. We still need a name and evidence of delivery.', 'That’s the gap. We can study how people kept accounts even when the marks leave the story of one payment unfinished.'],
    ],
  },
] as const;

export const tabletStudyHref = (index = 0) => '/learn/' + stops[index].id + '?study=first-tablets';
export function tabletStudyAvailable(lessons: readonly Lesson[]) {
  return stops.every(stop => lessons.some(l => l.id === stop.id && l.status === 'published' &&
    l.sections.some(s => s.modules.some(m => m.id === stop.module && m.type === 'evidence'))));
}
export function tabletStudyIndex(lessonId: string, search: string) {
  if (new URLSearchParams(search).get('study') !== 'first-tablets' || !tabletStudyAvailable(chronosContent.lessons)) return -1;
  return stops.findIndex(stop => stop.id === lessonId);
}

export function FirstTablets({ lesson, index, returnHref }: { lesson: Lesson; index: number; returnHref: string }) {
  const [choice, choose] = useState<number>();
  const stop = stops[index];
  const item = lesson.sections.flatMap(s => s.modules).find(m => m.id === stop.module);
  if (item?.type !== 'evidence') return null;
  const media = chronosContent.media.find(m => m.id === item.mediaId)!;
  const sources = chronosContent.sources.filter(s => media.sourceIds.includes(s.id));
  return <article className="tablets-study">
    <p className="eyebrow">The first tablets · Object {index + 1} of 2</p>
    <h1>{stop.title}</h1>
    <p className="study-story">{stop.story}</p>
    <div className="study-pair">
      <figure>
        <div className="evidence-image">
          <ResponsiveMedia media={media} alt={media.alt} sizes="(max-width:760px) 100vw, 440px" />
          <EvidenceViewer media={media} title={item.title} summary={media.alt}><p>{media.rightsLabel}</p></EvidenceViewer>
        </div>
        <figcaption>{item.title} · {media.depictionLabel}<br />{media.rightsLabel}
          <details><summary>Sources</summary>{sources.map(s => <p key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></p>)}</details>
        </figcaption>
      </figure>
      <div className="study-task">
        <h2>{index ? 'Which claim fits?' : 'What could a number tell you?'}</h2>
        <details><summary>Look closer</summary><p>{stop.clue}</p></details>
        {stop.choices.map((option, i) => <button type="button" key={i} aria-pressed={i === choice} onClick={() => choose(i)}>{option[0]}</button>)}
        <p className="study-reply" role="status">{choice !== undefined ? stop.choices[choice][1] : ''}</p>
        {index === 1 && choice !== undefined && <p>What would a fair receipt need to include today?</p>}
        <a className="primary" href={index ? returnHref : tabletStudyHref(1)}>{index ? 'Back to Home' : 'Inspect the second tablet →'}</a>
      </div>
    </div>
    <footer>{index === 1 && <a href={tabletStudyHref()}>See the first object again</a>}
      <a href={'/learn/' + lesson.id}>View lesson · {lesson.title}</a>
      <a href="/library">Back to Library</a></footer>
    <p className="study-note">The dispute is imagined. The objects are real. Your choices here aren’t saved and won’t change lesson progress.</p>
  </article>;
}
