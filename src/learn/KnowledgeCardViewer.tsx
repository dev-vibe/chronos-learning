import React, { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ChronosContentBundle } from '../../content/assemble';
import type { KnowledgeCard } from '../domains/contracts';
import { InteractiveKnowledgeCard } from './InteractiveKnowledgeCard';

type KnowledgeCardViewerProps = {
  card: KnowledgeCard;
  content?: ChronosContentBundle;
  onClose(): void;
};

/** Pick up an owned card in place. Closing returns focus to its trigger. */
export function KnowledgeCardViewer({ card, content, onClose }: KnowledgeCardViewerProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const sources = content?.sources.filter((source) => card.sourceIds.includes(source.id)) ?? [];
  const connections = card.connections?.filter((connection) =>
    content?.lessons.some((lesson) => lesson.id === connection.lessonId && lesson.status === 'published'),
  ) ?? [];
  const canRevisit = !content || content.lessons.some((lesson) => lesson.id === card.unlockLessonId && lesson.status === 'published');

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    return () => previous?.focus?.({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const controls = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], summary') ?? [])
        .filter((element) => !element.closest('[inert]') && (element.tagName === 'SUMMARY' || !element.closest('details:not([open])')));
      if (controls.length === 0) return;
      const active = document.activeElement;
      const inDirection = event.shiftKey ? [...controls].reverse() : controls;
      const direction = event.shiftKey ? Node.DOCUMENT_POSITION_PRECEDING : Node.DOCUMENT_POSITION_FOLLOWING;
      const next = inDirection.find((control) => active && dialogRef.current?.contains(active) && (active.compareDocumentPosition(control) & direction))
        ?? inDirection[0];
      event.preventDefault();
      next.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="kc-viewer-backdrop" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div ref={dialogRef} className="kc-viewer" role="dialog" aria-modal="true" aria-label={card.title}>
        <button ref={closeRef} type="button" className="kc-viewer-close" onClick={onClose} aria-label="Close card"><X aria-hidden="true" /></button>
        <InteractiveKnowledgeCard card={card} />
        <div className="kc-viewer-copy">
          <h2>{card.revealTitle}</h2>
          <p>{card.revealBody}</p>
          {canRevisit && <a href={`/learn/${card.unlockLessonId}`}>Revisit the lesson <ArrowRight aria-hidden="true" /></a>}
          {connections.length > 0 && (
            <div className="kc-viewer-notes">
              <h3>Related lessons</h3>
              <ul>
                {connections.map(({ lessonId, label, reason }) => (
                  <li key={lessonId}><a href={`/learn/${lessonId}`}>{label}</a><p>{reason}</p></li>
                ))}
              </ul>
            </div>
          )}
          {sources.length > 0 && (
            <details className="kc-viewer-notes">
              <summary>Sources</summary>
              <ul>
                {sources.map((source) => (
                  <li key={source.id}><a href={source.url} target="_blank" rel="noreferrer">{source.title}</a><p>{source.publisher}</p></li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}
