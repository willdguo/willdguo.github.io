import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  FiCheckCircle, FiChevronLeft, FiChevronRight, FiCircle, FiEdit3, FiFlag,
  FiHelpCircle, FiList, FiMessageCircle,
  FiRotateCcw, FiSend, FiTarget,
} from 'react-icons/fi';
import { CopyPrompt, HowToPlay } from './LateralGame';
import { playTurn, starter } from './puzzleHost';
import PuzzleCatalogue from './PuzzleCatalogue';
import './LateralPlayer.css';

const designs = { k1: 'Expand', k2: 'List', k3: 'Grid', k4: 'Drawer' };
const empty = { turns: [], hint: 0, mode: 'ask', ask: '', solve: '', finished: false, pending: false, error: '' };

function DesignPicker({ design, change }) {
  return (
    <div className="chat-picker" role="radiogroup" aria-label="Compare puzzle catalogues">
      {Object.entries(designs).map(([key, label]) => (
        <label key={key}>
          <input type="radio" name="play-layout" checked={key === design} onChange={() => change(key)} />
          {key.toUpperCase()} <span>{label}</span>
        </label>
      ))}
    </div>
  );
}

function History({ turns }) {
  const log = useRef(null);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [turns.length]);
  if (!turns.length) return null;
  return (
    <div className="turns" ref={log} role="log" aria-label="Question history" tabIndex={0}>
      {turns.map(({ text, reply, type, mode }, i) => (
        <div className={'turn ' + type} key={i}>
          <div className="entry">
            <span className="sr-only">{mode === 'solve' ? 'Your solution' : mode === 'hint' ? '' : 'Your question'} </span>
            {text}
          </div>
          <div className="reply">{reply}</div>
        </div>
      ))}
    </div>
  );
}

function Composer({ round, puzzle, update, submit }) {
  const field = useRef(null);
  const { mode } = round;
  const solving = mode === 'solve';
  const example = starter(puzzle.id);
  function setMode(next) {
    update({ mode: next });
    field.current.focus();
  }
  function send(e) {
    e.preventDefault();
    const text = round[mode].trim();
    if (!text || round.pending) return;
    submit(text);
    field.current.focus();
  }

  return (
    <form className="composer" onSubmit={send} aria-busy={round.pending}>
      <div className="mode-switch" role="group" aria-label="Message type">
        <button type="button" disabled={round.pending} aria-pressed={!solving} onClick={() => setMode('ask')}>
          <FiMessageCircle aria-hidden="true" /> Ask a question
        </button>
        <button type="button" disabled={round.pending} aria-pressed={solving} onClick={() => setMode('solve')}>
          <FiTarget aria-hidden="true" /> Solve it
        </button>
      </div>
      <div className="message-field">
        <FiEdit3 aria-hidden="true" />
        <textarea ref={field} rows={3} maxLength={600} readOnly={round.pending}
          aria-label={solving ? 'Your solution' : 'Your question'}
          placeholder={solving ? 'Explain what happened…' : 'Ask a yes/no question…'}
          value={round[mode]} onChange={e => update({ [mode]: e.target.value })}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e);
          }} />
        <button className="send" type="submit" disabled={round.pending || !round[mode].trim()}
          aria-label={solving ? 'Submit solution' : 'Ask'}>
          {round.pending ? 'Waiting…' : solving ? 'Submit' : 'Ask'} <FiSend aria-hidden="true" />
        </button>
      </div>
      {!round.pending && !round.error && !solving && !round.turns.length && !round.ask && (
        <div className="starter">Try <button type="button" onClick={() => {
          update({ ask: example });
          field.current.focus();
        }}>{example}</button></div>
      )}
    </form>
  );
}

export default function LateralPlayer({ puzzles, puzzle, choose, solved, onSolve, rounds, setRounds }) {
  const { search, pathname, hash } = useLocation();
  const navigate = useNavigate();
  const requested = new URLSearchParams(search).get('catalogue');
  const design = Object.hasOwn(designs, requested) ? requested : 'k1';
  const [confirm, setConfirm] = useState(null);
  const round = rounds[puzzle.id] || empty;
  const index = puzzles.indexOf(puzzle);
  const done = solved.has(puzzle.id);
  const catalogue = { puzzles, puzzle, solved, design, choose: id => choose(id, true) };
  const questions = round.turns.filter(t => t.mode === 'ask').length;
  const article = useRef(null);
  const previous = useRef({ id: puzzle.id, count: round.turns.length });

  useEffect(() => {
    const { id, count } = previous.current;
    previous.current = { id: puzzle.id, count: round.turns.length };
    if (puzzle.id !== id) setConfirm(null);
    else if (round.turns.length > count) {
      article.current.querySelector('.turn:last-child')?.scrollIntoView({ block: 'nearest' });
    }
  }, [puzzle.id, round.turns.length]);

  function update(changes) {
    setRounds(old => ({ ...old, [puzzle.id]: { ...(old[puzzle.id] || empty), ...changes } }));
    setConfirm(null);
  }
  function change(next) {
    const params = new URLSearchParams(search);
    params.set('set', 'lateral');
    params.delete('chat');
    params.set('catalogue', next);
    navigate({ pathname, search: params.toString(), hash }, { replace: true });
  }
  function browse() {
    const list = article.current.nextElementSibling;
    if (list.matches('details')) list.open = true;
    list.querySelector('[aria-current]')?.focus({ preventScroll: true });
    list.scrollIntoView({ block: 'nearest' });
  }
  async function submit(text) {
    const { mode, turns } = round;
    update({ pending: true, error: '' });
    const result = await playTurn(puzzle, mode, text, turns);
    // A turn belongs to the puzzle that sent it, even after switching puzzles.
    setRounds(old => ({
      ...old,
      [puzzle.id]: {
        ...old[puzzle.id], pending: false, error: result.error || '',
        ...(!result.error && {
          turns: [...turns, { mode, text, ...result }],
          [mode]: '', finished: result.type === 'correct',
        }),
      },
    }));
  }
  function hint() {
    update({ hint: round.hint + 1, turns: [...round.turns, {
      mode: 'hint', text: 'Hint ' + (round.hint + 1), reply: puzzle.hints[round.hint], type: 'clue',
    }] });
  }
  const status = <span className="turn-count">{questions} {questions === 1 ? 'question' : 'questions'}</span>;
  return (
    <div className="play-area" data-chat="c3">
      {(process.env.NODE_ENV === 'development' || Object.hasOwn(designs, requested)) &&
        <DesignPicker design={design} change={change} />}
      <div className="play-guide">
        <h2>How to play</h2>
        <p>Ask yes/no questions. Choose <strong>Solve it</strong> when you can explain what happened.</p>
        <p className="host-note">Cloudflare AI answers using your message and up to four recent questions and replies.</p>
      </div>
      <PuzzleCatalogue {...catalogue} placement="before" />
      <article ref={article} id={'puzzle-' + puzzle.id} tabIndex={-1}
        className="play-round chosen"
        aria-label={puzzle.title}>
        <div className="play-select">
          <h2>{puzzle.title}</h2>
          <div className="stepper">
            {(design === 'k1' || design === 'k2') &&
              <button className="browse-all" type="button" onClick={browse} aria-label="View puzzle catalogue">
                <FiList aria-hidden="true" /> <span>All puzzles</span>
              </button>}
            <button type="button" disabled={puzzles.length < 2} aria-label="Previous puzzle"
              onClick={() => choose(puzzles[(index + puzzles.length - 1) % puzzles.length].id)}><FiChevronLeft /></button>
            <span>{index + 1} / {puzzles.length}</span>
            <button type="button" disabled={puzzles.length < 2} aria-label="Next puzzle"
              onClick={() => choose(puzzles[(index + 1) % puzzles.length].id)}><FiChevronRight /></button>
          </div>
        </div>
        <div className="scene">
          <div className="scene-meta">
            <a className="index-link" href={'#puzzle-' + puzzle.id} aria-label={'Link to ' + puzzle.title}>
              [{String(puzzle.number).padStart(2, '0')}]
            </a>
            <span>{puzzle.difficulty}</span>
            {status}
          </div>
          <p>{puzzle.statement}</p>
        </div>
        {!round.finished && <Composer round={round} puzzle={puzzle} update={update} submit={submit} />}
        {round.pending && <span className="sr-only" role="status">Waiting for the host</span>}
        {round.error && <p className="host-error" role="alert">
          {round.error} Use <strong>Copy Prompt</strong> below to play with your own AI, or play with a friend who knows the answer.
        </p>}
        {round.finished === 'revealed' && <section className="ending"><h3>Answer</h3><p>{puzzle.answer}</p></section>}
        <div className="round-tools">
          {!round.finished && <>
            <button type="button" onClick={hint} disabled={round.pending || round.hint >= puzzle.hints.length}>
              <FiHelpCircle aria-hidden="true" /> {round.hint ? 'Next hint' : 'Hint'}
              <span className="hint-count">{round.hint}/{puzzle.hints.length}</span>
            </button>
            <button type="button" disabled={round.pending} onClick={() => setConfirm('reveal')}><FiFlag aria-hidden="true" /> Give up</button>
          </>}
          {round.finished || round.turns.length > 0 ? <button type="button" disabled={round.pending} onClick={() => round.finished ? update(empty) : setConfirm('reset')}>
            <FiRotateCcw aria-hidden="true" /> Restart
          </button> : null}
          <button type="button" disabled={round.pending} aria-pressed={done} aria-label={'Solved ' + puzzle.title} onClick={onSolve}>
            {done ? <FiCheckCircle aria-hidden="true" /> : <FiCircle aria-hidden="true" />}
            {done ? 'Solved' : 'Mark solved'}
          </button>
        </div>
        {confirm && <div className="confirmation">
          <span>{confirm === 'reset' ? 'Clear this conversation?' : 'Reveal the answer and end this round?'}</span>
          <button type="button" onClick={() => setConfirm(null)}>Keep playing</button>
          <button type="button" onClick={() => update(confirm === 'reset' ? empty : { finished: 'revealed' })}>
            {confirm === 'reset' ? 'Clear' : 'Show answer'}
          </button>
        </div>}
        <History key={puzzle.id} turns={round.turns} />
        <div className="play-external">
          <CopyPrompt key={puzzle.id} puzzle={puzzle} />
          <details>
            <summary>Play with a friend or another AI</summary>
            <HowToPlay />
          </details>
        </div>
      </article>
      <PuzzleCatalogue {...catalogue} placement="after" />
    </div>
  );
}
