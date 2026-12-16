import test from 'node:test'
import assert from 'node:assert/strict'
import { calculate } from './planner-model.js'

const base = Object.freeze({
  balance: 1000, risk: 2, entry: 100, manual: true, stop: 90, low: 95, buffer: 2,
  t1: 110, t2: 130, split: 25, fee: 0, slip: 0, gapPct: 10
})
const costs = { balance: 9753, risk: 1, fee: 2, slip: 3 }

function check(inputs, expected) {
  const result = calculate({ ...base, ...inputs })
  assert.ok(!result.error, result.error)
  for (const [field, target] of Object.entries(expected)) {
    const value = result[field]
    if (typeof target === 'boolean') {
      assert.equal(value, target, field)
      continue
    }
    assert.ok(Number.isFinite(value), field + ' must be finite')
    // Relative tolerance keeps the checks meaningful for small token prices.
    const tolerance = target === 0 ? 1e-12 : 1e-10 * Math.abs(target)
    assert.ok(Math.abs(value - target) <= tolerance, field + ' expected ' + target + ', got ' + value)
  }
}

test('A partial sale followed by the stop can still lose money', () => {
  check({}, {
    stop: 90, budget: 20, units: 2, cost: 200, loss: 20, capped: false,
    first: 20, second: 60, both: 50, partial: -10, gap: -38, blocked: -200,
    rr: 2.5, breakEven: 100
  })
})

test('Only the active stop method determines risk per token', () => {
  check({ manual: false, stop: NaN }, { stop: 93.1, units: 200 / 69, loss: 20 })
  check({ manual: false, buffer: 0, gapPct: 0 }, { stop: 95, units: 4, gap: -20 })
  check({ low: NaN, buffer: NaN }, { stop: 90, units: 2 })
})

test('Fees and adverse fills compound on both sides, even for the first target', () => {
  // Each token costs $105.06. The stop returns $85.554, the first exit just
  // $104.566, and the second $123.578. All results below are net of costs.
  check(costs, {
    units: 5, cost: 525.3, loss: 97.53, first: -2.47, second: 92.59,
    both: 68.825, partial: -73.765, gap: -140.307, blocked: -525.3,
    breakEven: 105.06 / 0.9506, rr: 68.825 / 97.53
  })
})

test('Available cash caps spot exposure including entry costs', () => {
  check({ ...costs, balance: 157.59, risk: 100 }, {
    capped: true, units: 1.5, budget: 157.59, cost: 157.59, blocked: -157.59,
    loss: 29.259, both: 20.6475, rr: 20.6475 / 29.259
  })
})

test('The optional target prices recover one and three net stop losses, including fees', () => {
  const { oneR, threeR } = calculate({ ...base, ...costs, t1: NaN, t2: NaN })
  check({ ...costs, t1: oneR, t2: threeR, split: 50 }, {
    first: 97.53, second: 292.59, both: 195.06, partial: 0, rr: 2
  })
})

test('Scaling token prices changes quantity without changing dollar outcomes', () => {
  for (const scale of [1e-11, 1000]) {
    const prices = Object.fromEntries(['entry','stop','t1','t2'].map(k => [k, base[k] * scale]))
    check(prices, {
      units: 2 / scale, stop: prices.stop, breakEven: prices.entry, cost: 200,
      loss: 20, both: 50, partial: -10, gap: -38, blocked: -200, rr: 2.5
    })
  }
})

test('Invalid levels, balances and percentages return a readable error', () => {
  const invalid = {
    balance: [0, -1, Infinity], risk: [0, -1, 101], entry: [0, NaN],
    stop: [0, 100, 101], low: [0, 100, 102], buffer: [-1, 100],
    t1: [99, 100, 130], t2: [109, 110, Infinity], split: [0, 100],
    fee: [-1, 100], slip: [-1, 100], gapPct: [-1, 100]
  }
  for (const [key, values] of Object.entries(invalid)) {
    for (const value of [...values, NaN]) {
      const manual = !['low','buffer'].includes(key)
      const result = calculate({ ...base, manual, [key]: value })
      assert.ok(typeof result.error === 'string' && result.error.trim(), key + ' = ' + value)
    }
  }
  const outOfRange = calculate({ ...base, entry: 1e308, stop: 5e307, t1: 1.1e308, t2: 1.5e308 })
  assert.ok(outOfRange.error)
  assert.equal(calculate({ ...base,entry:1e308,stop:5e307,t1:110 }).threeR,undefined)
})
