import assert from 'node:assert/strict'
import test from 'node:test'
import { initialState, normalizeCost, reduce } from 'dsh-man-report'
import { usageTotals } from '../lib/public-pricing.js'

const event = (type, seq, data) => ({ type, seq, time: 1000 + seq, data })

test('sample capacity allows an existing step to be replaced, but an extra call makes the turn incomplete', () => {
  const start = event('turn/start', 1, { turn: 1 })
  let state = reduce(initialState({}, 0), start)
  function sample(seq, step, inputTokens) {
    const usage = { inputTokens, outputTokens: 0 }
    state = reduce(state, event('assistant/message', seq, { turn: 1, step, usage }))
  }
  for (let step = 1; step <= 2048; step++) sample(step + 1, step, 1)
  sample(2050, 1, 2)
  assert.equal(state.samples.length, 2048)
  assert.equal(state.incomplete, false)
  assert.deepEqual(state.samples.at(-1), { key: 'step:1', input: 2, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0, provider: '', model: '', time: 3050 })
  sample(2051, 2049, 100)
  state = reduce(state, event('turn/end', 2052, { turn: 1, reason: { kind: 'completed' } }))
  const turn = state.recent[0]
  assert.equal(turn.samples.length, 2048)
  assert.equal(turn.incomplete, true)
  assert.deepEqual(usageTotals(turn.samples, turn.incomplete), {
    input: 2049, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0,
    total: 2049, available: false, calls: 2048,
  })
})

test('usage totals reject unsafe sums while an explicitly measured zero stays available', () => {
  assert.deepEqual(usageTotals([{ input: Number.MAX_SAFE_INTEGER }, { cacheRead: 1 }]), {
    input: Number.MAX_SAFE_INTEGER, output: 0, cacheRead: 1, cacheWrite: 0, reasoning: 0,
    total: null, available: false, calls: 2,
  })
  const measuredZero = usageTotals([{ input: 0, output: 0 }])
  assert.equal(measuredZero.total, 0)
  assert.equal(measuredZero.available, true)
})

test('meter quote becomes unknown if individually finite call costs overflow in aggregate', () => {
  const call = { apiCost: Number.MAX_VALUE, priced: true }
  const raw = { found: true, apiCost: Number.MAX_VALUE, calls: [call, call] }
  assert.equal(normalizeCost({ ...raw, calls: [call] }, 'USD').status, 'estimated')
  assert.deepEqual(normalizeCost(raw, 'USD'), {
    currency: 'USD', scope: 'turn', source: 'cost-meter', includesSubagents: false,
    status: 'unknown', amount: null, reason: 'inconsistent-cost',
  })
})
