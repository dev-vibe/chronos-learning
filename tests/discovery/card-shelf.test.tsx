// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { chronosContent } from '../../content/chronos';
import { CardShelf } from '../../src/app/CardShelf';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.history.replaceState(null, '', '/');
});

const own = (cardId: string) => ({ cardId, acquiredAt: '2026-10-23T00:00:00Z' });

describe('CardShelf', () => {
  it('opens the Library fragment after the shelf mounts', () => {
    window.history.replaceState(null, '', '/library#your-cards');
    const scrollIntoView = vi.fn();
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: scrollIntoView });
    try {
      render(<CardShelf content={chronosContent} ownedCards={[]} />);
      const shelf = screen.getByRole('region', { name: 'Your cards' });
      expect(shelf.id).toBe('your-cards');
      expect(document.activeElement).toBe(shelf);
      expect(scrollIntoView).toHaveBeenCalledOnce();
    } finally {
      Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView');
    }
  });

  it('labels its empty example and explains how cards are earned', () => {
    render(<CardShelf content={chronosContent} ownedCards={[]} />);
    expect(screen.getByText('Example card')).toBeTruthy();
    expect(screen.getByText(/some lessons add a knowledge card when your parent passes them/i)).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('shows older owned cards once and supports recall, source details, and returning to the lesson', async () => {
    const recall = chronosContent.cards.find((card) => card.recallPrompt)!;
    const otherCards = chronosContent.cards.filter((card) => card.id !== recall.id);
    const latest = otherCards.slice(0, 4);
    const owned = [...latest.map(({ id }) => own(id)), own(recall.id), own(recall.id), own('card.stale')];
    const source = chronosContent.sources.find((source) => recall.sourceIds.includes(source.id))!;
    const user = userEvent.setup();
    render(<CardShelf content={chronosContent} ownedCards={owned} />);
    expect(latest).toHaveLength(4);
    expect(screen.getAllByRole('button')).toHaveLength(5);
    const trigger = screen.getByRole('button', { name: recall.title });
    expect(screen.getAllByRole('button').at(-1)).toBe(trigger);

    await user.click(trigger);
    const dialog = within(screen.getByRole('dialog', { name: recall.title }));
    await user.click(dialog.getByRole('button', { name: 'Turn over to try remembering' }));
    expect(dialog.getByText(recall.recallPrompt!)).toBeTruthy();
    expect(dialog.getByText(recall.place, { selector: '.kc-back .card-class' })).toBeTruthy();
    expect(dialog.queryByRole('list', { name: /what to remember/i })).toBeNull();
    await user.click(dialog.getByRole('button', { name: /show what to remember/i }));
    expect(document.activeElement).toBe(dialog.getByRole('list', { name: /what to remember/i }));
    await user.tab();
    expect(document.activeElement).toBe(dialog.getByRole('button', { name: 'Turn card back over' }));
    expect(dialog.getByRole('link', { name: /revisit the lesson/i }).getAttribute('href')).toBe(`/learn/${recall.unlockLessonId}`);

    await user.click(dialog.getByText('Sources'));
    expect(dialog.getByRole('link', { name: source.title }).getAttribute('href')).toBe(source.url);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
