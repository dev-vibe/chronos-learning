import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Layers3 } from 'lucide-react';
import { chronosContent } from '../../content/chronos';
import { bronzeAgeCase } from '../../content/investigations/bronze-age';
import {
  canFinish, confidenceLevels, decodeNotebook, emptyNotebook, notebookKey, stageFor, verdicts,
  type EvidenceNote, type Exhibit, type Finding, type Investigation, type Notebook, type Position,
} from '../domains/investigations';
import { ResponsiveMedia } from './ResponsiveMedia';
import { EvidenceViewer } from './EvidenceViewer';
import './investigation.css';

const story: Investigation = bronzeAgeCase;
const items = story.exhibits;
const titleOf = (id: string) => story.theories.find(t => t.id === id)?.label ?? 'Several causes together';
const nextOpen = (book: Notebook) => items.find(item => !book.evidence[item.id]?.verdict);
const mediaFor = (id: string) => chronosContent.media.find(m => m.id === id)!;
const answerLimit = 2400;

function References({ ids }: { ids: readonly string[] }) {
  const sources = chronosContent.sources.filter(s => ids.includes(s.id));
  return <details className="case-references"><summary>Sources</summary>
    {sources.map(s => <p key={s.id}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> · {s.publisher}</p>)}
  </details>;
}

function ObjectView({ mediaId, caption }: { mediaId: string; caption: string }) {
  const media = mediaFor(mediaId);
  return <figure className="case-object">
    <ResponsiveMedia media={media} alt={media.alt} sizes="(max-width: 820px) 94vw, 560px" loading="eager" />
    <figcaption><EvidenceViewer media={media} title={caption} summary={media.alt}>
      <p>{media.rightsLabel}</p>
    </EvidenceViewer>{caption}<small>{media.rightsLabel}</small></figcaption>
  </figure>;
}

function Confidence({ value, change }: { value: Position['confidence']; change: (level: Position['confidence']) => void }) {
  return <fieldset className="case-options"><legend>How sure are you?</legend>
    {confidenceLevels.map(level => <button type="button" key={level} aria-pressed={level === value} onClick={() => change(level)}>{level}</button>)}
  </fieldset>;
}

function Opening({ first, choose, begin }: { first?: Position; choose: (p: Position) => void; begin: () => void }) {
  const art = mediaFor(story.openingMediaId);
  const [idea, setIdea] = useState<Position | undefined>(first);
  return <>
    <div className="case-lead">
      <div>
        <p className="case-kicker">{story.period}</p>
        <h1>{story.title}</h1>
        <p className="case-story">{story.opening}</p>
        <References ids={story.openingSourceIds} />
      </div>
      <figure>
        <ResponsiveMedia media={art} alt={art.alt} sizes="(max-width: 820px) 94vw, 540px" loading="eager" decoding="sync" />
        <figcaption>{art.depictionLabel} · {art.rightsLabel}</figcaption>
      </figure>
    </div>
    {first ? <div className="case-reading">
      <h2>Your starting theory</h2><p>{titleOf(first.theory)} · {first.confidence}</p>
      <button className="case-main" onClick={begin}>Return to the evidence <ArrowRight /></button>
    </div> : <>
      <h2>Which theory would you test first?</h2>
      <div className="case-theories" role="group" aria-label="Starting theory">
        {story.theories.map((t, i) => <button type="button" key={t.id} aria-pressed={idea?.theory === t.id}
          onClick={() => setIdea({ theory: t.id, confidence: idea?.confidence ?? 'Tentative' })}>
          <span className="case-code">{'ABC'[i]}{idea?.theory === t.id && <Check aria-hidden="true" />}</span>
          <strong>{t.label}</strong>{t.claim}
        </button>)}
      </div>
      {idea && <div className="case-row"><Confidence value={idea.confidence} change={confidence => setIdea({ ...idea, confidence })} />
        <button className="case-main" onClick={() => choose(idea)}>Open the evidence <ArrowRight /></button></div>}
    </>}
  </>;
}

function Examine({ exhibit: e, theory, record, save, advance }: {
  exhibit: Exhibit; theory: string; record?: EvidenceNote; save: (entry: EvidenceNote) => void; advance: () => void;
}) {
  const [reveal, setReveal] = useState(!!record?.verdict);
  const index = items.indexOf(e);
  const entry = record ?? { note: '' };
  const mediaSources = [e.mediaId, e.secondMediaId].flatMap(id => id ? mediaFor(id).sourceIds : []);
  return <>
    <p className="case-kicker">{e.place} · {e.date}</p>
    <h1>{e.title}</h1>
    <div className="case-pair">
      <div>
        {e.mediaId && <ObjectView mediaId={e.mediaId} caption={e.caption} />}
        {e.secondMediaId && <ObjectView mediaId={e.secondMediaId} caption={e.secondCaption!} />}
        {!e.mediaId && <div className="case-report"><span className="case-kicker">{e.kind}</span><p>{e.observation}</p><small>{e.caption}</small></div>}
        <References ids={[...e.sourceIds, ...mediaSources]} />
      </div>
      <div className="case-reading">
        {e.mediaId && <><p className="case-kicker">{e.kind}</p><p>{e.observation}</p></>}
        <h2>{e.question}</h2>
        <details className="case-note"><summary>{entry.note ? 'Your note' : 'Make a note'}</summary>
          <textarea aria-label="Your evidence note" placeholder="What stands out?" rows={3} maxLength={800}
            value={entry.note} onChange={ev => save({ ...entry, note: ev.target.value })} />
        </details>
        <button className="case-text" aria-expanded={reveal} aria-controls="case-reading" onClick={() => setReveal(!reveal)}>
          {reveal ? 'Hide interpretation' : 'Compare with a historian’s reading'}</button>
        <div id="case-reading" hidden={!reveal}>
          <div className="case-inference"><strong>Interpretation</strong><p>{e.interpretation}</p>
            <strong>What remains uncertain</strong><p>{e.limit}</p></div>
          <fieldset className="case-options"><legend>How does this affect your theory about {theory.toLowerCase()}?</legend>
            {verdicts.map(v => <button type="button" key={v} aria-pressed={entry.verdict === v} onClick={() => save({ ...entry, verdict: v })}>{v}</button>)}
          </fieldset>
          {entry.verdict && <button className="case-main" onClick={advance}>
            {index < items.length - 1 ? 'Next source' : 'Review the evidence'} <ArrowRight /></button>}
        </div>
      </div>
    </div>
  </>;
}

function Board({ book, move }: { book: Notebook; move: (page: string) => void }) {
  const next = nextOpen(book);
  return <>
    <p className="case-kicker">Your starting theory</p>
    <h1>{titleOf(book.first!.theory)}</h1>
    <p className="case-story">{story.theories.find(t => t.id === book.first!.theory)?.challenge}</p>
    <div className="case-ledger">{items.map((item, i) => {
      const note = book.evidence[item.id];
      return <button key={item.id} onClick={() => move(item.id)}>
        <span className="case-code">0{i + 1}</span>
        <span><strong>{item.title}</strong><small>{item.place} · {item.date}</small>
          {note?.note && <span className="case-quote">{note.note}</span>}</span>
        <span>{note?.verdict ?? 'Examine'} <ArrowRight size={16} /></span>
      </button>;
    })}</div>
    <button className="case-main" onClick={() => move(next?.id ?? 'write')}>
      {next ? 'Examine the next source' : book.history.length ? 'Revisit your conclusion' : 'Build your argument'} <ArrowRight /></button>
  </>;
}
function Synthesis({ book, answer, update, finish }: {
  book: Notebook; answer: Finding; update: (answer: Finding) => void; finish: () => void;
}) {
  return <>
    <p className="case-kicker">Your conclusion</p>
    <h1>What brought the palaces down?</h1>
    <p className="case-story">You started with {titleOf(book.first!.theory).toLowerCase()}. Keep that explanation, change it, or connect several causes.</p>
    <fieldset className="case-options"><legend>What fits best now?</legend>
      {[...story.theories, { id: 'combined', label: 'Several causes together' }].map(t =>
        <button type="button" key={t.id} aria-pressed={answer.theory === t.id}
          onClick={() => update({ ...answer, theory: t.id })}>{t.label}</button>)}
    </fieldset>
    <div className="case-pair">
      <fieldset className="case-cite"><legend>Choose at least two sources for your case.</legend>
        {items.map(item => {
          const selected = answer.cited.includes(item.id);
          return <div key={item.id}><label>
            <input type="checkbox" checked={selected} onChange={() => update({ ...answer, cited: selected ?
              answer.cited.filter(id => id !== item.id) : [...answer.cited, item.id] })} />
            {item.title}</label>
            {book.evidence[item.id]?.note && <p>{book.evidence[item.id].note}</p>}
            <details><summary>Review this source</summary><p>{item.observation}</p><p>{item.limit}</p></details>
          </div>;
        })}
      </fieldset>
      <div className="case-reading">
        <label htmlFor="explanation">How does the evidence fit your explanation? What still doesn’t fit?</label>
        <textarea id="explanation" rows={7} value={answer.text} maxLength={answerLimit}
          onChange={e => update({ ...answer, text: e.target.value })} />
        <Confidence value={answer.confidence} change={confidence => update({ ...answer, confidence })} />
        <button className="case-main" disabled={!canFinish(story, book, answer)} onClick={finish}>Finish investigation <Check /></button>
        {!canFinish(story, book, answer) && <p className="case-small">To finish, choose two sources and write your reasoning.</p>}
      </div>
    </div>
  </>;
}

function Result({ book, revise }: { book: Notebook; revise: () => void }) {
  const latest = book.history[book.history.length - 1];
  const cite = (answer: Finding) => answer.cited.map(id => items.find(item => item.id === id)!.title).join(' · ');
  return <>
    <p className="case-kicker">Investigation complete</p>
    <h1>Your account of the collapse</h1>
    <div className="case-pair">
      <div className="case-reading">
        <p className="case-kicker">Your starting point</p><p>{titleOf(book.first!.theory)} · {book.first!.confidence}</p>
        <p className="case-kicker">Your conclusion</p>
        <h2>{titleOf(latest.theory)}</h2><p>{latest.confidence}</p>
        <p className="case-quote">{latest.text}</p><small>{cite(latest)}</small>
        {book.history.length > 1 && <details><summary>Earlier conclusions</summary>
          {book.history.slice(0, -1).map((h, i) => <div key={i}>
            <strong>{titleOf(h.theory)} · {h.confidence}</strong><p className="case-quote">{h.text}</p><small>{cite(h)}</small>
          </div>)}
        </details>}
        <button className="case-text" onClick={revise}>Revise your explanation</button>
      </div>
      <div className="case-report"><span className="case-kicker">A historian’s perspective</span>
        <p>{story.conclusion}</p>
        <References ids={[...story.openingSourceIds, ...items.flatMap(item => item.sourceIds)]} />
      </div>
    </div>
    <div className="case-row"><a className="case-main" href="/library">Back to Library <ArrowRight /></a>
      {[...new Set(items.map(e => e.lessonId))].map(id => <a key={id} href={'/learn/' + id}>
        {chronosContent.lessons.find(l => l.id === id)?.title}</a>)}
    </div>
  </>;
}

// A pilot notebook lives in this tab, separate from the parent review and lesson gateways.
export function InvestigationWorkspace({ profile }: { profile: string }) {
  const key = notebookKey(story, profile);
  const [initial] = useState(() => {
    try { return { book: decodeNotebook(story, sessionStorage.getItem(key)), failed: false }; }
    catch { return { book: emptyNotebook(), failed: true }; }
  });
  const [book, setBook] = useState(initial.book);
  const [failed, setFailed] = useState(initial.failed);
  const [resetting, setResetting] = useState(false);
  const [hash, setHash] = useState(() => stageFor(story, initial.book, window.location.hash.slice(1)));
  const page = stageFor(story, book, hash);
  const heading = useRef<HTMLDivElement>(null);
  const index = items.findIndex(item => item.id === page);
  const item = items[index];
  const last = book.history[book.history.length - 1];
  const answer = book.draft ?? last ?? { ...book.first!, text: '', cited: [] };

  function save(next: Notebook) {
    setBook(next);
    try {
      if (initial.failed && failed) return;
      sessionStorage.setItem(key, JSON.stringify(next));
      setFailed(false);
    } catch { setFailed(true); }
  }
  function move(to: string) {
    setResetting(false);
    if (window.location.hash !== '#' + to) window.location.hash = to;
    setHash(to);
  }
  useEffect(() => {
    // Canonicalize a fresh or resumed visit so Back returns to this exact step.
    window.history.replaceState(window.history.state, '', '#' + page);
    const change = () => { setResetting(false); setHash(window.location.hash.slice(1)); };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, [page]);
  useEffect(() => {
    document.title = (item?.title ?? story.title) + ' · Chronos';
    heading.current?.querySelector('h1')?.setAttribute('tabindex', '-1');
    heading.current?.querySelector('h1')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page, item]);

  const reset = () => {
    try { sessionStorage.removeItem(key); setFailed(false); } catch { setFailed(true); }
    setBook(emptyNotebook());
    move('opening');
  };
  return <div className="case-workspace" ref={heading}>
    <div className="case-navigation">
      {page === 'opening' ? <a href="/library"><ArrowLeft /> Library</a>
        : <button onClick={() => move('opening')}><ArrowLeft /> The letter</button>}
      <span>{item ? 'Evidence ' + (index + 1) + ' of ' + items.length : 'Investigation'}</span>
      {book.first && <button onClick={() => move('board')}><Layers3 /> Evidence board</button>}
    </div>
    {book.first && item && <nav className="case-index" aria-label="Evidence">
      {items.map((e, i) => <button key={e.id} aria-current={page === e.id ? 'step' : undefined}
        onClick={() => move(e.id)} aria-label={e.title + (book.evidence[e.id]?.verdict ? ', weighed' : '')}>
        {book.evidence[e.id]?.verdict ? <Check size={16} /> : '0' + (i + 1)} <span>{e.kind}</span>
      </button>)}
    </nav>}
    {failed && <p role="alert">The notebook couldn’t be read or saved. Keep this page open to keep your work.</p>}
    {page === 'opening' && <Opening first={book.first} choose={first => {
      save({ ...book, first }); move(items[0].id);
    }} begin={() => move('board')} />}
    {item && <Examine key={item.id} exhibit={item} theory={titleOf(book.first!.theory)}
      record={book.evidence[item.id]} save={entry => save({ ...book, evidence: { ...book.evidence, [item.id]: entry } })}
      advance={() => move(items[index + 1]?.id ?? 'board')} />}
    {page === 'board' && <Board book={book} move={move} />}
    {page === 'write' && <Synthesis book={book} answer={answer} update={draft => save({ ...book, draft })}
      finish={() => { if (canFinish(story, book, answer)) {
        save({ ...book, history: [...book.history, answer], draft: undefined }); move('result');
      } }} />}
    {page === 'result' && <Result book={book} revise={() => { save({ ...book, draft: last }); move('write'); }} />}
    {book.first && page !== 'result' && !!last && <button className="case-text" onClick={() => move('result')}>Read your saved conclusion</button>}
    <footer className="case-footer">
      <span>{failed ? 'Notes aren’t being saved.' : 'Your notes stay in this tab for this profile.'} This investigation is ungraded and separate from lesson progress.</span>
      {(book.first || failed) && (resetting ? <div>Clear all your work on this case?
        <button onClick={reset}>Clear notebook</button><button onClick={() => setResetting(false)}>Cancel</button>
      </div> : <button onClick={() => setResetting(true)}>Start over</button>)}
    </footer>
  </div>;
}
