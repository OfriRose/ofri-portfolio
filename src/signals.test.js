import test from 'node:test'
import assert from 'node:assert/strict'
import { signals, mean } from './signals.js'

test('illustrative power differs over time but averages to the same value', () => {
  const [a, b] = signals
  assert.equal(a.length, b.length)
  assert.notDeepEqual(a, b)
  assert.equal(mean(a), mean(b))
  assert.ok(Math.max(...a) > Math.max(...b))
  for (const value of [...a, ...b]) {
    assert.ok(value >= 0 && value <= 100, 'outside the power chart scale')
  }
})
