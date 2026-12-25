// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { lessons, prompts } from '../../content/chronos';
import { setUnlockPreviewLessonsForTests } from '../../src/config/runtimeFlags';
import { LearnApp } from '../../src/learn/LearnApp';
import { LocalPreviewGateway } from '../../src/learn/progress';
import numbers from '../../docs/research/world-history-openings.json';

beforeEach(() => {
  setUnlockPreviewLessonsForTests(true);
  localStorage.clear();
  sessionStorage.clear();
  vi.stubGlobal('matchMedia', () => ({ matches:false, addEventListener(){}, removeEventListener(){}, addListener(){}, removeListener(){} }));
  vi.stubGlobal('scrollTo', () => {});
  vi.stubGlobal('IntersectionObserver', class { observe(){} unobserve(){} disconnect(){} });
  vi.stubGlobal('ResizeObserver', class { observe(){} unobserve(){} disconnect(){} });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it.each(numbers)('WH %s renders the investigation, saves both responses and finishes locally', async n => {
  const lesson = lessons.find(x => x.heroMediaId === 'media.wh'+n+'.hero')!;
  const gateway = new LocalPreviewGateway();
  const view = render(<LearnApp lessonId={lesson.id} gatewayFactory={async () => gateway} />);
  const choice = prompts.find(x => x.id === lesson.promptIds[0])!;
  const written = prompts.find(x => x.id === lesson.promptIds[1])!;
  if (choice.kind !== 'supported-selection') throw Error(choice.id);
  const block = await waitFor(() => {
    const block = view.container.querySelector('.knowledge-block');
    expect(block).toBeTruthy();
    return block!;
  });
  const investigation = lesson.sections.flatMap(s => s.modules).find(m => m.type === 'knowledge');
  if (investigation?.type !== 'knowledge') throw Error(lesson.id);
  expect(block.textContent).toContain(investigation.title);
  const inputs = view.container.querySelectorAll<HTMLInputElement>('input[type=radio]');
  expect(inputs.length).toBe(choice.options.length);
  const index = choice.options.findIndex(x => x.id === choice.bestOptionId);
  fireEvent.click(inputs[index]);
  fireEvent.click(view.getByText('Check my answer'));
  await waitFor(async () => expect((await gateway.load(lesson.id)).responses[choice.id]).toBe(choice.bestOptionId));
  const answer = 'I would compare the clues from this lesson before deciding. ' + lesson.title;
  fireEvent.change(view.container.querySelector('textarea')!, {target:{value:answer}});
  fireEvent.click(view.getByText('Save my answer'));
  await waitFor(async () => expect((await gateway.load(lesson.id)).responses[written.id]).toBe(answer));
  fireEvent.click(await view.findByText('Finish lesson'));
  await waitFor(async () => expect((await new LocalPreviewGateway().load(lesson.id)).status).toBe('completed'));
}, 12000);
