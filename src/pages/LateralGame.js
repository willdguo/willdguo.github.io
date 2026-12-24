import { useEffect, useRef, useState } from 'react';
import { FiCheck, FiCopy, FiHelpCircle, FiX } from 'react-icons/fi';
import { hostPrompt } from './hostPrompt';

export function HowToPlay() {
  return (
    <section className="how-to" aria-labelledby="play-heading">
      <h2 id="play-heading">How to play</h2>
      <p>Ask a friend who knows the answer, or an AI host, yes/no questions to figure out the scenario.
        The host can reply <em>Yes</em>, <em>No</em>, <em>Maybe</em> if it’s possible but uncertain,{' '}
        <em>Irrelevant</em> if it doesn’t matter, or <em>Rephrase</em> if your question is ambiguous.</p>
      <p>Playing solo? Choose <strong>Copy Prompt</strong> and paste it into a fresh AI chat.
        Ask for a <strong>Hint</strong>, type <strong>Solve:</strong> followed by your explanation,
        or type <strong>Give up</strong> to see the answer.</p>
      <p className="claude-note">
        Turn off thinking/reasoning, if possible, before you paste. Most models will spoil the solution if reasoning is visible.
      </p>
    </section>
  );
}

export function CopyPrompt({ puzzle }) {
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState('');
  const field = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2400);
    return () => clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (fallback) {
      field.current.focus();
      field.current.select();
    }
  }, [fallback]);

  async function copy() {
    const prompt = hostPrompt(puzzle);
    try {
      await navigator.clipboard.writeText(prompt);
      setFallback('');
      setCopied(true);
    } catch {
      if (fallback) {
        field.current.focus();
        field.current.select();
      } else setFallback(prompt);
    }
  }

  function close() {
    setFallback('');
    button.current.focus();
  }

  return (
    <div className="copy-control">
      <button type="button" onClick={copy} ref={button} aria-label={'Copy Prompt for ' + puzzle.title}>
        {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
        <span role="status">{copied ? 'Copied!' : 'Copy Prompt'}</span>
      </button>
      {fallback && (
        <div className="manual-copy">
          <label>Copy this prompt manually and paste it into a new chat.
            <textarea ref={field} rows="4" value={fallback} readOnly onFocus={e => e.target.select()}
              onKeyDown={e => { if (e.key === 'Escape') close(); }} />
          </label>
          <button type="button" onClick={close}><FiX aria-hidden="true" /> Close</button>
        </div>
      )}
    </div>
  );
}

export function Hints({ hints }) {
  const [count, setCount] = useState(0);
  return (
    <>
      <div className="hint-control">
        <button type="button" aria-expanded={count > 0}
          onClick={() => setCount(count === hints.length ? 0 : count + 1)}>
          <FiHelpCircle aria-hidden="true" />
          {count === hints.length ? 'Hide hints' : count ? 'Next hint' : 'Hint'}
        </button>
        {count > 0 && <span className="hint-count">{count}/{hints.length}</span>}
      </div>
      <div className="hint-area" aria-live="polite" aria-relevant="additions">
        {count > 0 && <ol className="hint-list">
          {hints.slice(0, count).map(hint => <li key={hint}>{hint}</li>)}
        </ol>}
      </div>
    </>
  );
}
