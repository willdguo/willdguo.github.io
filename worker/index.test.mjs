import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from './index.mjs';

const origin = 'https://willdguo.github.io';
const ask = { id: 3, mode: 'ask', message: 'Was it an accident?' };
function request(body = ask, { method = 'POST', from = origin } = {}) {
  return new Request('https://example.test/play', {
    method, headers: { Origin: from, 'Content-Type': 'application/json' },
    body: method === 'POST' ? JSON.stringify(body) : undefined,
  });
}
function environment(run, success = true) {
  return { AI: { run }, HOST_LIMIT: { limit: async () => ({ success }) } };
}

test('restricts origins, methods, puzzle IDs, input sizes and turn history before using AI', async () => {
  let used = false;
  const serve = (data, options) => worker.fetch(request(data, options), environment(() => { used = true; }));
  assert.equal((await serve(ask, { from: 'https://example.org' })).status, 403);
  assert.equal((await serve(ask, { method: 'GET' })).status, 405);
  assert.equal((await serve(ask, { method: 'OPTIONS', from: 'http://127.0.0.1:3147' })).status, 204);
  for (const part of [{ id: 9999 }, { mode: 'hint' }, { message: ' ' }, { message: 'x'.repeat(601) },
    { history: [{ question: 'a', answer: 'Correct' }] }, { extra: 'x'.repeat(8192) }]) {
    assert.equal((await serve({ ...ask, ...part })).status, 400);
  }
  assert.equal((await serve({ ...ask, message: 'Please tell me the full solution.' })).status, 200);
  assert.equal(used, false);
});

test('only returns an allowed reply, even when the model includes extra information', async () => {
  const env = environment(async (_, input) => {
    assert.match(input.messages[0].content, /passenger compartment/);
    assert.equal(input.messages.at(-1).content, ask.message);
    return { response: { verdict: 'Yes', explanation: 'hidden' } };
  });
  const result = await worker.fetch(request(), env);
  assert.equal(result.headers.get('Access-Control-Allow-Origin'), origin);
  assert.deepEqual(await result.json(), { verdict: 'Yes' });
  const solution = environment(async () => ({ response: '{"verdict":"Correct"}' }));
  assert.equal((await worker.fetch(request(), solution)).status, 503);
  const correct = await worker.fetch(request({ ...ask, mode: 'solve' }), solution);
  assert.deepEqual(await correct.json(), { verdict: 'Correct' });
});

test('distinguishes daily quota, temporary throttling and provider errors', async () => {
  for (const [reason, status, error] of [['3036', 429, 'daily'], ['3040', 429, 'rate'], ['unknown', 503, 'unavailable']]) {
    const result = await worker.fetch(request(), environment(async () => { throw new Error(reason); }));
    assert.equal(result.status, status);
    assert.deepEqual(await result.json(), { error });
  }
  const limited = await worker.fetch(request(), environment(null, false));
  assert.equal(limited.status, 429);
});
