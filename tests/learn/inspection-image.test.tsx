// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { chronosContent } from '../../content/chronos';
import { inspectionForMedia } from '../../content/inspections';
import type { LessonModule } from '../../src/domains/contracts';
import { EvidenceModule } from '../../src/learn/EvidenceModule';

const reliefId = 'media.diplomacy.simbel';
const craniumId = 'media.humans.jebel-irhoud-cranium';

function renderEvidence(mediaId: string) {
  const media = chronosContent.media.find((entry) => entry.id === mediaId)!;
  const module = chronosContent.lessons.flatMap((lesson) => lesson.sections.flatMap((section) => section.modules))
    .find((entry): entry is Extract<LessonModule, { type: 'evidence' }> => entry.type === 'evidence' && entry.mediaId === mediaId)!;
  const source = chronosContent.sources.find((entry) => entry.id === media.sourceIds[0]);
  return { ...render(<EvidenceModule module={module} media={media} source={source} sources={chronosContent.sources} />), media, module };
}

beforeEach(() => vi.stubEnv('VITE_MEDIA_PROVIDER', 'repository'));
afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

it('shows the relief in full and reveals one detail at a time through native controls', async () => {
  const user = userEvent.setup();
  const { container, media } = renderEvidence(reliefId);
  const group = screen.getByRole('group', { name: 'Look closer' });
  const wheel = within(group).getByRole('button', { name: 'Find the wheel' });
  const hands = within(group).getByRole('button', { name: 'See his hands' });
  const photo = screen.getByRole('img', { name: media.alt });
  const [wheelDetail, handsDetail] = inspectionForMedia(reliefId)!.details;
  const ring = () => container.querySelector<HTMLElement>('.inspection-image__ring');
  expect(ring()).toBeNull();
  expect(screen.queryByText(wheelDetail.description)).toBeNull();
  expect(screen.queryByText(handsDetail.description)).toBeNull();

  fireEvent.load(photo);
  await user.tab();
  expect(document.activeElement).toBe(wheel);
  await user.keyboard('{Enter}');
  expect(wheel.getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByText(wheelDetail.description).getAttribute('aria-live')).toBe('polite');
  expect(ring()?.getAttribute('aria-hidden')).toBe('true');

  await user.tab();
  expect(document.activeElement).toBe(hands);
  await user.keyboard(' ');
  expect(hands.getAttribute('aria-pressed')).toBe('true');
  expect(wheel.getAttribute('aria-pressed')).toBe('false');
  expect(screen.queryByText(wheelDetail.description)).toBeNull();
  expect(screen.getByText(handsDetail.description)).toBeTruthy();
  expect(container.querySelectorAll('.inspection-image__ring')).toHaveLength(1);
  expect(screen.getByRole('img', { name: media.alt })).toBe(photo);

  await user.keyboard('{Enter}');
  expect(hands.getAttribute('aria-pressed')).toBe('false');
  expect(screen.queryByText(handsDetail.description)).toBeNull();
  expect(ring()).toBeNull();
});

it('identifies the composite as scientific and preserves enlargement and attribution', async () => {
  const user = userEvent.setup();
  const { media, module } = renderEvidence(craniumId);
  const [face, braincase] = inspectionForMedia(craniumId)!.details;
  expect(screen.getByText('Scientific reconstruction')).toBeTruthy();
  expect(screen.queryByText(face.description)).toBeNull();
  await user.click(screen.getByRole('button', { name: face.label }));
  expect(screen.getByText(face.description)).toBeTruthy();
  await user.click(screen.getByRole('button', { name: braincase.label }));
  expect(screen.getByText(braincase.description)).toBeTruthy();

  const enlarge = screen.getByRole('button', { name: `Enlarge ${module.title}` });
  await user.click(enlarge);
  const dialog = screen.getByRole('dialog', { name: module.title });
  expect(within(dialog).getByRole('img', { name: media.alt })).toBeTruthy();
  expect(within(dialog).getByText(media.depictionLabel)).toBeTruthy();
  expect(within(dialog).getByText(media.rightsLabel)).toBeTruthy();
  await user.click(within(dialog).getByRole('button', { name: 'Close enlarged image' }));
  expect(document.activeElement).toBe(enlarge);

  await user.click(screen.getByText('Source and image details'));
  expect(screen.getByText(media.rightsLabel)).toBeTruthy();
  expect(screen.getByRole('link', { name: /New fossils from Jebel Irhoud/i })).toBeTruthy();
});

it('keeps ordinary evidence available without inspection controls', () => {
  const { media, module } = renderEvidence('media.diplomacy.stag');
  expect(screen.getByRole('img', { name: media.alt })).toBeTruthy();
  expect(screen.getByText('Photo of the real thing')).toBeTruthy();
  expect(screen.getByRole('button', { name: `Enlarge ${module.title}` })).toBeTruthy();
  expect(screen.queryByRole('group', { name: 'Look closer' })).toBeNull();
});
