import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  FiArrowRight, FiArrowUp, FiBookOpen, FiCheckCircle, FiChevronDown, FiChevronLeft,
  FiChevronRight, FiCircle, FiEdit3, FiFlag, FiHelpCircle, FiMessageCircle,
  FiRotateCcw, FiSend, FiTarget,
} from 'react-icons/fi';
import { CopyPrompt, HowToPlay } from './LateralGame';
import { previewReply, starter } from './previewHost';
import './LateralPlayer.css';

const designs = { c1: 'Classic', c2: 'Chat', c3: 'Notebook', c4: 'Focus' };
const empty = { turns: [], hint: 0, mode: 'ask', ask: '', solve: '', finished: false };

function DesignPicker({ design, change }) {
  return (
    <div className="chat-picker" role="radiogroup" aria-label="Compare play layouts">
      {Object.entries(designs).map(([key, label]) => (
        <label key={key}>
          <input type="radio" name="play-layout" checked={key === design} onChange={() => change(key)} />
          {key.toUpperCase()} <span>{label}</span>
        </label>
      ))}
    </div>
  );
}

function History({ turns, design }) {
  const log = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const compact = design === 'c4' && turns.length > 1;
  const visible = compact && !expanded ? turns.slice(-1) : turns;
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [turns.length, expanded, design]);
  if (!turns.length) return null;
  return (
    <>
      {compact && <button className="history-toggle" type="button" aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}>
        <FiBookOpen aria-hidden="true" /> {expanded ? 'Latest reply only' : 'Show all ' + turns.length + ' turns'}
      </button>}
      <div className="turns" ref={log} role="log" aria-label="Question history" tabIndex={0}>
        {visible.map(({ text, reply, type, mode }, i) => (
          <div className={'turn ' + type} key={turns.length - visible.length + i}>
            <div className="entry">
              <span className="sr-only">{mode === 'solve' ? 'Your solution' : mode === 'hint' ? '' : 'Your question'} </span>
              {text}
            </div>
            <div className="reply">{reply}</div>
          </div>
        ))}
      </div>
    </>
  );
}

function Composer({ round, puzzle, update, design, submit }) {
  const field = useRef(null);
  const { mode } = round;
  const solving = mode === 'solve';
  const example = starter(puzzle.id);
  const SendIcon = { c1: FiArrowRight, c2: FiArrowUp, c3: FiSend, c4: FiArrowRight }[design];
  function setMode(next) {
    update({ mode: next });
    field.current.focus();
  }
  function send(e) {
    e.preventDefault();
    const text = round[mode].trim();
    if (!text) return;
    submit(text);
    field.current.focus();
  }

  return (
    <form className="composer" onSubmit={send}>
      <div className="mode-switch" role="group" aria-label="Message type">
        <button type="button" aria-pressed={!solving} onClick={() => setMode('ask')}>
          <FiMessageCircle aria-hidden="true" /> Ask a question
        </button>
        <button type="button" aria-pressed={solving} onClick={() => setMode('solve')}>
          <FiTarget aria-hidden="true" /> Solve it
        </button>
      </div>
      <div className="message-field">
        {design === 'c3' && <FiEdit3 aria-hidden="true" />}
        <textarea ref={field} rows={solving || design === 'c3' ? 3 : 1}
          aria-label={solving ? 'Your solution' : 'Your question'}
          placeholder={solving ? 'Explain what happened…' : 'Ask a yes/no question…'}
          value={round[mode]} onChange={e => update({ [mode]: e.target.value })}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e);
          }} />
        <button className="send" type="submit" disabled={!round[mode].trim()}
          aria-label={solving ? 'Submit solution' : 'Ask'}>
          {design !== 'c2' && (solving ? 'Submit' : 'Ask')} <SendIcon aria-hidden="true" />
        </button>
      </div>
      {!solving && !round.turns.length && (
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
  const requested = new URLSearchParams(search).get('chat');
  const design = Object.hasOwn(designs, requested) ? requested : 'c1';
  const [confirm, setConfirm] = useState(null);
  const round = rounds[puzzle.id] || empty;
  const index = puzzles.indexOf(puzzle);
  const questions = round.turns.filter(t => t.mode === 'ask').length;
  const article = useRef(null);
  const previous = useRef({ id: puzzle.id, count: round.turns.length });

  useEffect(() => {
    const { id, count } = previous.current;
    previous.current = { id: puzzle.id, count: round.turns.length };
    if (puzzle.id !== id) setConfirm(null);
    else if (round.turns.length > count) {
      const target = design === 'c3' || round.finished ? '.turn:last-child' : '.message-field';
      article.current.querySelector(target)?.scrollIntoView({ block: 'nearest' });
    }
  }, [puzzle.id, round.turns.length, round.finished, design]);

  function update(changes) {
    setRounds(old => ({ ...old, [puzzle.id]: { ...(old[puzzle.id] || empty), ...changes } }));
    setConfirm(null);
  }
  function change(next) {
    const params = new URLSearchParams(search);
    params.set('set', 'lateral');
    params.set('chat', next);
    navigate({ pathname, search: params.toString(), hash }, { replace: true });
  }
  function submit(text) {
    const { mode } = round;
    const response = previewReply(puzzle, mode, text);
    // Leave progress to the visitor while the practice host only checks keywords.
    update({
      turns: [...round.turns, { mode, text, ...response }],
      [mode]: '', finished: response.type === 'correct',
    });
  }
  function hint() {
    update({ hint: round.hint + 1, turns: [...round.turns, {
      mode: 'hint', text: 'Hint ' + (round.hint + 1), reply: puzzle.hints[round.hint], type: 'clue',
    }] });
  }
  const status = <span className="turn-count">{questions} {questions === 1 ? 'question' : 'questions'}</span>;
  const transcript = <History key={puzzle.id} turns={round.turns} design={design} />;
  const notebook = design === 'c3';
  return (
    <div className="play-area" data-chat={design}>
      {(process.env.NODE_ENV === 'development' || Object.hasOwn(designs, requested)) &&
        <DesignPicker design={design} change={change} />}
      <div className="play-guide">
        <h2>How to play</h2>
        <p>Ask yes/no questions. Choose <strong>Solve it</strong> when you can explain what happened.</p>
        <p className="preview-note">Practice mode · Sample replies only. Use Copy Prompt to play with your own AI.</p>
      </div>
      <article ref={article} id={'puzzle-' + puzzle.id} tabIndex={-1}
        className={'play-round' + (hash === '#puzzle-' + puzzle.id ? ' chosen' : '')}
        aria-label={puzzle.title}>
        <div className="play-select">
          <label>
            <select aria-label="Choose a puzzle" value={puzzle.id} onChange={e => choose(Number(e.target.value))}>
              {puzzles.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
            </select>
            <FiChevronDown aria-hidden="true" />
          </label>
          <div className="stepper">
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
        {!notebook && transcript}
        {!round.finished && <Composer round={round} puzzle={puzzle} update={update} design={design} submit={submit} />}
        {round.finished === 'revealed' && <section className="ending"><h3>Answer</h3><p>{puzzle.answer}</p></section>}
        <div className="round-tools">
          {!round.finished && <>
            <button type="button" onClick={hint} disabled={round.hint >= puzzle.hints.length}>
              <FiHelpCircle aria-hidden="true" /> {round.hint ? 'Next hint' : 'Hint'}
              <span className="hint-count">{round.hint}/{puzzle.hints.length}</span>
            </button>
            <button type="button" onClick={() => setConfirm('reveal')}><FiFlag aria-hidden="true" /> Give up</button>
          </>}
          {round.finished || round.turns.length > 0 ? <button type="button" onClick={() => round.finished ? update(empty) : setConfirm('reset')}>
            <FiRotateCcw aria-hidden="true" /> Restart
          </button> : null}
          <button type="button" aria-pressed={solved} aria-label={'Solved ' + puzzle.title} onClick={onSolve}>
            {solved ? <FiCheckCircle aria-hidden="true" /> : <FiCircle aria-hidden="true" />}
            {solved ? 'Solved' : 'Mark solved'}
          </button>
        </div>
        {confirm && <div className="confirmation">
          <span>{confirm === 'reset' ? 'Clear this conversation?' : 'Reveal the answer and end this round?'}</span>
          <button type="button" onClick={() => setConfirm(null)}>Keep playing</button>
          <button type="button" onClick={() => update(confirm === 'reset' ? empty : { finished: 'revealed' })}>
            {confirm === 'reset' ? 'Clear' : 'Show answer'}
          </button>
        </div>}
        {notebook && transcript}
        <div className="play-external">
          <CopyPrompt key={puzzle.id} puzzle={puzzle} />
          <details>
            <summary>Play with a friend or another AI</summary>
            <HowToPlay />
          </details>
        </div>
      </article>
    </div>
  );
}
