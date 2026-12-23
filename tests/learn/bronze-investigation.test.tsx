// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { chronosContent } from '../../content/chronos';
import { bronzeAgeCase as data } from '../../content/investigations/bronze-age';
import { canFinish, canInvestigate, caseHref, decodeNotebook, emptyNotebook, hostLesson, notebookKey, stageFor, type Finding, type Notebook } from '../../src/domains/investigations';
import { InvestigationWorkspace } from '../../src/learn/InvestigationWorkspace';
import { LearnApp } from '../../src/learn/LearnApp';
import { LocalPreviewGateway } from '../../src/learn/progress';

beforeEach(() => {
  window.history.replaceState({}, '', caseHref);
  sessionStorage.clear();
  vi.stubGlobal('scrollTo', vi.fn());
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
  vi.stubEnv('VITE_MEDIA_PROVIDER','repository');
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  sessionStorage.clear();
  window.history.replaceState({}, '', '/');
});

const first = { theory: data.theories[0].id, confidence: 'Tentative' as const };
const full: Notebook = { first, history: [], evidence: Object.fromEntries(data.exhibits.map(e => [e.id, { verdict: 'Inconclusive', note: '' }])) };
const answer: Finding = { ...first, text: 'These two scenes serve the king.', cited: ['victory', 'watch'] };

it('requires published source lessons, approved media and traceable sources', () => {
  expect(canInvestigate(data, chronosContent)).toBe(true);
  expect(new Set(data.exhibits.map(e => e.id)).size).toBe(data.exhibits.length);
  expect(canInvestigate(data, { ...chronosContent, lessons: chronosContent.lessons.filter(l => l.id !== hostLesson) })).toBe(false);
  expect(canInvestigate(data, { ...chronosContent, media: chronosContent.media.filter(m => m.id !== 'media.collapse.cart') })).toBe(false);
  expect(canInvestigate(data, { ...chronosContent, sources: [] })).toBe(false);
});

it('accepts competing arguments and requires two distinct citations and a reflection', () => {
  for (const theory of [...data.theories.map(t => t.id), 'combined']) {
    expect(canFinish(data, full, { ...answer, theory })).toBe(true);
  }
  expect(canFinish(data, full, { ...answer, cited: ['cargo','cargo'] })).toBe(false);
  expect(canFinish(data, full, { ...answer, text: ' ' })).toBe(false);
  expect(canFinish(data, { ...full, evidence: {} }, answer)).toBe(false);
  expect(stageFor(data, emptyNotebook(), 'result')).toBe('opening');
  expect(stageFor(data, { ...full, evidence: {} }, 'write')).toBe('board');
  expect(stageFor(data, full, 'result')).toBe('write');
  expect(() => decodeNotebook(data, '{"history":"oops"}')).toThrow();
});

it('does not call a progress-creating lesson load, mark a section or submit work', async () => {
  const gateway = new LocalPreviewGateway();
  vi.spyOn(gateway, 'loadJourneySummaries').mockResolvedValue({});
  const load = vi.spyOn(gateway, 'load');
  const submit = vi.spyOn(gateway, 'submit');
  const mark = vi.spyOn(gateway, 'markSection');
  render(<LearnApp lessonId={hostLesson} gatewayFactory={async () => gateway} />);
  await screen.findByRole('heading', { name: data.title });
  fireEvent.click(screen.getByRole('button', { name: /Attacks/ }));
  fireEvent.click(screen.getByText('Open the evidence'));
  expect(screen.getByText(data.exhibits[0].title)).toBeTruthy();
  expect(load).not.toHaveBeenCalled();
  expect(submit).not.toHaveBeenCalled();
  expect(mark).not.toHaveBeenCalled();
});

it('retains an earlier explanation after revision, isolates profiles and clears only the active case', () => {
  const a = notebookKey(data, 'one');
  const b = notebookKey(data, 'two');
  sessionStorage.setItem(a, JSON.stringify({ ...full, history: [answer] }));
  sessionStorage.setItem(b, JSON.stringify(emptyNotebook()));
  const view = render(<InvestigationWorkspace profile="one" />);
  expect(screen.getByText(answer.text)).toBeTruthy();
  fireEvent.click(screen.getByText('Revise your explanation'));
  fireEvent.click(screen.getByText('Several causes together'));
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Both war and trade could matter.' } });
  fireEvent.click(screen.getByText('Finish investigation'));
  expect(decodeNotebook(data, sessionStorage.getItem(a)).history.map(x => x.text)).toEqual([answer.text, 'Both war and trade could matter.']);
  expect(screen.getByText('Earlier conclusions')).toBeTruthy();
  view.unmount();
  const other = render(<InvestigationWorkspace profile="two" />);
  expect(screen.queryByText(answer.text)).toBeNull();
  expect(screen.getByText(data.title)).toBeTruthy();
  other.unmount();
  render(<InvestigationWorkspace profile="one" />);
  fireEvent.click(screen.getByText('Start over'));
  fireEvent.click(screen.getByText('Clear notebook'));
  expect(sessionStorage.getItem(a)).toBeNull();
  expect(sessionStorage.getItem(b)).toBeTruthy();
});
