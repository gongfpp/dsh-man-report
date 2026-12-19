import assert from 'node:assert/strict'
import test from 'node:test'
import { initialState, normalizeCost, reduce } from '../index.js'
import { usageTotals } from '../lib/public-pricing.js'

const event = (type, seq, data) => ({ type, seq, time: 1_000 + seq, data })
const start = (seq, turn) => event('turn/start', seq, { turn })
const finish = (seq, turn) => event('turn/end', seq, { turn, reason: { kind: 'completed' } })
const message = (seq, turn, usage) => event('assistant/message', seq, { turn, step: 1, usage })
const fresh = () => initialState({ origin: 'main' }, 0)

test('a completed turn without usage is still a completion with unavailable tokens', () => {
  const state = [start(1, 1), finish(2, 1)].reduce(reduce, fresh())
  const [turn] = state.recent
  assert.equal(state.latest.turn, 1)
  assert.equal(turn.incomplete, false)
  assert.deepEqual(usageTotals(turn.samples, turn.incomplete), {
    input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0,
    total: 0, available: false, calls: 0,
  })
})

test('a serialized projection recovers its active calls, then resets usage for the next turn', () => {
  const pending = [
    start(1, 1),
    event('request/context', 2, { provider: 'test', model: 'chat' }),
    message(3, 1, { inputTokens: 10, outputTokens: 5, reasoningTokens: 3 }),
    message(4, 1, { inputTokens: 6, outputTokens: 2, cacheReadTokens: -1 }),
  ].reduce(reduce, fresh())
  const restored = JSON.parse(JSON.stringify(pending))
  assert.equal(reduce(restored, message(3, 1, { inputTokens: 90, outputTokens: 90 })), restored)
  const state = [finish(5, 1), start(6, 2), message(7, 2, { inputTokens: 2, outputTokens: 1 }), finish(8, 2)].reduce(reduce, restored)
  const [first, second] = state.recent
  assert.equal(first.incomplete, true)
  assert.deepEqual(usageTotals(first.samples, first.incomplete), {
    input: 10, output: 5, cacheRead: 0, cacheWrite: 0, reasoning: 3,
    total: 15, available: false, calls: 1,
  })
  assert.equal(second.incomplete, false)
  assert.equal(second.samples[0].provider, 'test')
  assert.equal(second.samples[0].model, 'chat')
  assert.equal(usageTotals(second.samples, second.incomplete).available, true)
  assert.equal(usageTotals(second.samples).total, 3)
})

test('null calls and rows from a fee service produce an unknown quote', () => {
  for (const calls of [[null], [{ priced: true, apiCost: 1, rows: [null] }]]) {
    const quote = normalizeCost({ found: true, apiCost: 1, calls }, 'CNY')
    assert.equal(quote.status, 'unknown')
    assert.equal(quote.amount, null)
    assert.equal(quote.reason, 'unpriced-usage')
  }
})
