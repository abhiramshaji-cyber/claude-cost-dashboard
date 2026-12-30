import assert from 'node:assert/strict'
import test from 'node:test'
import { processRows } from '../src/utils.ts'

const known = {
  usage_date_utc: '2026-10-05', api_key: 'alpha', model: 'Claude Sonnet 4 (latest)',
  token_type: 'input_no_cache', cost_usd: '3', cost_type: 'tokens',
}

test('retain spend and mark only users affected by a missing price', () => {
  const gap = { ...known, model: 'Unlisted', cost_usd: '8' }
  const data = processRows([known, gap, gap, { ...known, api_key: 'beta' }])
  assert.equal(data.totalCost, 22)
  assert.deepEqual(data.unpricedModels, ['Unlisted'])
  assert.equal(data.users[0].tokensUnavailable, true)
  assert.equal(data.users[0].total, 19)
  assert.equal(data.users[1].tokensUnavailable, false)
  assert.equal(data.users[1].totalTokens, 1_000_000)
})

test('web searches need no model price and cache reads use their own rate', () => {
  const data = processRows([
    { ...known, model: '--', cost_type: 'web_search' },
    { ...known, token_type: 'input_cache_read', cost_usd: '0.30' },
  ])
  assert.deepEqual(data.unpricedModels, [])
  assert.equal(data.totalTokens, 1_000_000)
  assert.equal(data.wsCost, 3)
})

test('a missing token type rate also prevents a partial estimate', () => {
  const data = processRows([{ ...known, token_type: 'future_type' }])
  assert.equal(data.users[0].tokensUnavailable, true)
  assert.equal(data.tokenCost, 3)
})
