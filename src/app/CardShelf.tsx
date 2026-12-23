import React, { useEffect, useRef, useState } from 'react';
import { Archive, ArrowUpRight } from 'lucide-react';
import type { ChronosContentBundle } from '../../content/assemble';
import type { MediaAsset } from '../domains/contracts';
import { knowledgeCardTypeLabel } from '../domains/knowledgeCards';
import type { JourneyStateLoad } from '../infrastructure/journeys/gateway';
import { KnowledgeCardViewer } from '../learn/KnowledgeCardViewer';
import { ResponsiveMedia } from '../learn/ResponsiveMedia';
import './card-shelf.css';

type CardShelfProps = {
  content: ChronosContentBundle;
  ownedCards: JourneyStateLoad['ownedCards'];
};

function ShelfArtwork({ media }: { media?: MediaAsset }) {
  return (
    <span className="card-shelf-artwork">
      {media
        ? <ResponsiveMedia media={media} alt="" sizes="(max-width: 600px) 45vw, 200px" loading="lazy" />
        : <Archive aria-hidden="true" />}
    </span>
  );
}

export function CardShelf({ content, ownedCards }: CardShelfProps) {
  const [viewingCardId, setViewingCardId] = useState<string>();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsById = new Map(content.cards.map((card) => [card.id, card]));
  const mediaById = new Map(content.media.map((media) => [media.id, media]));
  const ownedIds = new Set(ownedCards.map(({ cardId }) => cardId));
  const cards = [...ownedIds]
    .map((cardId) => cardsById.get(cardId))
    .filter((card) => card !== undefined);
  const viewingCard = cards.find((card) => card.id === viewingCardId);
  const publishedLessonIds = new Set(content.lessons.filter((lesson) => lesson.status === 'published').map((lesson) => lesson.id));
  const example = cards.length ? undefined : content.cards.find((card) => publishedLessonIds.has(card.unlockLessonId) && mediaById.has(card.mediaId));

  useEffect(() => {
    // The Library can mount after the browser first resolves the fragment.
    if (window.location.hash !== '#your-cards') return;
    const section = sectionRef.current;
    if (!section) return;
    const reveal = () => {
      if (!section.isConnected || window.location.hash !== '#your-cards') return;
      section.focus({ preventScroll: true });
      section.scrollIntoView?.({ behavior: 'instant', block: 'start' });
    };
    if (document.fonts?.status === 'loading') {
      void document.fonts.ready.then(reveal);
    } else {
      reveal();
    }
  }, []);

  return (
    <section ref={sectionRef} className="card-shelf" id="your-cards" aria-labelledby="your-cards-title" tabIndex={-1}>
      <header className="card-shelf-header">
        <h2 id="your-cards-title">Your cards</h2>
        {cards.length > 0 && <p>Pick up a card and turn it over to see what you remember.</p>}
      </header>
      {cards.length > 0 ? (
        <ul className="card-shelf-grid">
          {cards.map((card) => (
            <li key={card.id}>
              <button
                type="button"
                className="card-shelf-item"
                aria-label={card.title}
                aria-haspopup="dialog"
                onClick={() => setViewingCardId(card.id)}
              >
                <ShelfArtwork media={mediaById.get(card.mediaId)} />
                <span className="card-shelf-label">
                  <span className="card-shelf-category">{knowledgeCardTypeLabel(card.category)}</span>
                  <strong>{card.title}</strong>
                  <span className="card-shelf-date">{card.date.display}</span>
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="card-shelf-empty">
          {example ? (
            <figure className="card-shelf-example">
              <ShelfArtwork media={mediaById.get(example.mediaId)} />
              <figcaption>Example card <strong>{example.title}</strong></figcaption>
            </figure>
          ) : <Archive className="card-shelf-empty-icon" aria-hidden="true" />}
          <p>Some lessons add a Knowledge Card when your parent passes them. Your cards will appear here so you can come back to the things you discovered.</p>
        </div>
      )}
      {viewingCard && <KnowledgeCardViewer key={viewingCard.id} card={viewingCard} content={content} onClose={() => setViewingCardId(undefined)} />}
    </section>
  );
}
