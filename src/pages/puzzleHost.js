const endpoint = 'https://willdguo-puzzle-host.wguo.workers.dev/play';
const replies = ['Yes', 'No', 'Maybe', 'Irrelevant', 'Rephrase'];

const openers = {
  3: 'Did they all die at the same time?',
  31: 'Was he in danger?',
  32: 'Was he driving?',
  24: 'Was a shot fired?',
  33: 'Was it an accident?',
  1: 'Was the dust poisonous?',
  2: 'Did he taste the soup?',
};
export const starter = id => openers[id] || 'Was it an accident?';

const unavailable = { error: 'The AI host is unavailable right now.' };
export async function playTurn(puzzle, mode, message, turns) {
  // Keep follow-up context small. Hints, answer text and drafts never leave the page.
  const history = turns.filter(t => t.mode === 'ask' && replies.includes(t.reply))
    .slice(-4).map(t => ({ question: t.text.slice(0, 180), answer: t.reply }));
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: puzzle.id, mode, message, history }),
      signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer',
    });
    if (response.status === 429) {
      const body = await response.json().catch(() => ({}));
      return { error: body.error === 'daily'
        ? 'The AI host has reached its daily limit. It resets at midnight UTC.'
        : 'The AI host has reached its request limit. Try again in a minute.' };
    }
    if (!response.ok) return unavailable;
    const { verdict } = await response.json();
    if (mode === 'ask' && replies.includes(verdict)) return { type: 'response', reply: verdict };
    if (mode === 'solve') {
      if (verdict === 'Correct') return { type: 'correct', reply: 'Solved! ' + puzzle.answer };
      if (verdict === 'Incomplete') return { type: 'unmatched', reply: 'Not quite. Keep investigating or try a hint.' };
    }
    return unavailable;
  } catch {
    return unavailable;
  } finally {
    clearTimeout(timer);
  }
}
