import { useEffect, useState } from 'react';
import { PiCheck, PiCopy } from 'react-icons/pi';

export default function Copy({ label, value }) {
  const [feedback, setFeedback] = useState('');
  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(''), 1800);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback('Copied');
    } catch {
      window.prompt(label, value);
    }
  }

  return (
    <button className="copy" type="button" onClick={copy} title={label} aria-label={label}>
      {feedback ? <PiCheck aria-hidden="true" /> : <PiCopy aria-hidden="true" />}
      <span role="status">{feedback}</span>
    </button>
  );
}
