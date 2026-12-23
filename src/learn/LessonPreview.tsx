import React from 'react';
import { chronosContent } from '../../content/chronos';
import type { Lesson } from '../domains/contracts';
import { stripTermMarkup } from '../domains/lessonTerms';
import { EvidenceViewer } from './EvidenceViewer';
import { InspectionImage } from './InspectionImage';
import { inspectionForMedia } from '../../content/inspections';
import { ResponsiveMedia } from './ResponsiveMedia';
import './lesson-preview.css';

// The question belongs to a particular view of the object. A newly published
// lesson without an authored question falls back to its own opening hook.
const questions: Record<string, string> = {
  'media.writing.proto-cuneiform-tablet': 'Can you find a mark that appears more than once? What might someone have wanted to count?',
  'media.egypt.narmer-palette': 'Who takes up the most space? What might the carver want you to think about him?',
  'media.caral.sunken-plaza': 'Where would you stand if you wanted everyone in the plaza to see you?',
  'media.pyramids.giza-evidence-chain': 'Which clue would you follow to find out when people built the pyramid?',
  'media.indus.seal': 'Can you tell where the picture ends and the signs begin?',
  'media.kerma.met-beaker': 'Look at the rim and the base. Which part would you find hardest to make?',
  'media.akkad.naram-sin-stele': 'Which figure looks most powerful? Find two details that give you that impression.',
  'media.exchange.kanesh-envelope': 'Why would someone put a clay letter inside more clay?',
  'media.steppe.wagon': 'Look at the wheels. Which parts would you change to make the ride faster?',
  'media.hammurabi.law-stele': 'Where does the picture stop and the writing begin? Who could see the picture from far away?',
  'media.shang.owl': 'Can you find the handle? How would you pick up this owl?',
  'media.diplomacy.simbel': 'The king has both hands on his bow. Who’s driving the chariot?',
};

export function LessonPreview({ lesson, steps }: { lesson: Lesson; steps: Lesson[] }) {
  const evidence = lesson.sections.flatMap(s => s.modules)
    .find(m => m.type === 'evidence' && questions[m.mediaId]);
  const object = evidence?.type === 'evidence' ? evidence : undefined;
  const media = chronosContent.media.find(m => m.id === (object?.mediaId ?? lesson.heroMediaId));
  const source = chronosContent.sources.find(s => s.id === media?.sourceIds[0]);
  const inspection = media && inspectionForMedia(media.id);
  const viewer = media && <EvidenceViewer media={media} title={object?.title ?? lesson.title} summary={object ? stripTermMarkup(object.body) : lesson.heroCaption}>
    <p>{media.rightsLabel}</p>{source && <a href={source.url} target="_blank" rel="noreferrer">{source.title}</a>}
  </EvidenceViewer>;
  return <div className="lesson-preview">
    {media && <figure>
      <div className="preview-image">
        {inspection ? <InspectionImage media={media} sizes="(max-width:760px) 90vw, 460px" inspection={inspection}>{viewer}</InspectionImage>
          : <><ResponsiveMedia media={media} sizes="(max-width:760px) 90vw, 460px" alt={media.alt} />{viewer}</>}
      </div>
      <figcaption>{object ? object.artifactLabel : lesson.heroLabel} · {media.depictionLabel}<br />{media.rightsLabel}</figcaption>
    </figure>}
    <div className="preview-copy">
      <p className="eyebrow">Lesson preview</p>
      <h1>{lesson.title}</h1>
      <p className="preview-question">{object ? questions[object.mediaId] : lesson.significance}</p>
      {steps.length > 0 && <div className="preview-steps">
        <strong>{steps.length === 1 ? 'Finish this lesson first' : 'Your path to this lesson'}</strong>
        <ol>{steps.map(step => <li key={step.id}>{step.title}</li>)}</ol>
      </div>}
    </div>
  </div>;
}
