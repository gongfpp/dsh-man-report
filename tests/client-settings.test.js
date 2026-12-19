import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { runInNewContext } from 'node:vm'

const source = readFileSync(new URL(import.meta.resolve('dsh-man-report/client')), 'utf8')
const preferenceKey = 'man-report.preferences.v2'

function settings(storage = new Map()) {
  let definition
  runInNewContext(source, {
    window: { __ModuleLoader__: { load: value => { definition = value } } },
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
  }, { filename: 'client.js' })
  let amountText
  const react = {
    Component: class {},
    createElement: (type, props, ...children) => ({ type, props: props ?? {}, children }),
    useState: initial => initial === '0.31' ? [amountText ?? initial, value => { amountText = value }] : [initial],
    useEffect() {},
    useCallback: callback => callback,
    useSyncExternalStore: (_subscribe, snapshot) => snapshot(),
  }
  assert.equal(definition.id, 'dsh-man-report')
  const plugin = definition.factory(name => { assert.equal(name, 'react'); return react })
  let view
  plugin.apply({
    locale: { getSnapshot: () => ({ active: 'en' }) },
    slots: {
      inject: (_name, load) => load(),
      register: (spec, render) => { if (spec.key === definition.id) view = render },
    },
  })
  function find(predicate, node) {
    if (!node || typeof node !== 'object') return undefined
    if (predicate(node)) return node.props
    return node.children.map(child => find(predicate, child)).find(Boolean)
  }
  return predicate => find(predicate, view({ view: 'page' }).type())
}

const input = type => node => node.type === 'input' && node.props.type === type
const cssClass = name => node => node.props.className === name

test('malformed preferences show enabled money reporting with default volume and currency', () => {
  const control = settings(new Map([[preferenceKey, '{']]))
  assert.equal(control(input('checkbox')).checked, true)
  assert.equal(control(input('range')).value, 0.85)
  assert.equal(control(cssClass('manReport-report-mode')).value, 'money')
  assert.equal(control(cssClass('manReport-currency')).value, 'CNY')
})

test('legacy preferences migrate once, clamp volume, and never replace an existing preference', () => {
  const legacy = JSON.stringify({ volume: 7, enabled: false, currency: 'USD' })
  const storage = new Map([['man-031.preferences.v2', legacy]])
  const migrated = settings(storage)
  assert.equal(storage.get(preferenceKey), legacy)
  assert.equal(migrated(input('range')).value, 1)
  assert.equal(migrated(input('checkbox')).checked, false)
  assert.equal(migrated(cssClass('manReport-currency')).value, 'USD')

  const current = JSON.stringify({ volume: -1, currency: [], reportMode: 'tokens' })
  storage.set(preferenceKey, current)
  const saved = settings(storage)
  assert.equal(storage.get(preferenceKey), current)
  assert.equal(saved(input('range')).value, 0)
  assert.equal(saved(cssClass('manReport-report-mode')).value, 'tokens')
  assert.equal(saved(cssClass('manReport-currency')), undefined)
})

test('money preview rejects empty, oversized and imprecise text but accepts exact decimals', () => {
  const control = settings()
  const amount = () => control(cssClass('manReport-preview-amount'))
  for (const [value, valid] of [
    ['', false], ['9'.repeat(2048), false], ['1e-2', false], ['0.10000000000000001', false],
    ['1000000000000', false], [' 000.0100 ', true], ['999999999999', true],
  ]) {
    amount().onChange({ target: { value } })
    assert.equal(amount()['aria-invalid'], !valid, `input length ${value.length}: ${value.slice(0, 32)}`)
    assert.equal(control(node => node.type === 'button').disabled, !valid)
  }
})

test('Token preview distinguishes zero from invalid negative or fractional values', () => {
  const control = settings(new Map([[preferenceKey, '{"reportMode":"tokens"}']]))
  const amount = () => control(cssClass('manReport-preview-amount'))
  assert.equal(amount().inputMode, 'numeric')
  for (const [value, valid] of [['-1', false], ['1.5', false], ['0', true], ['01', true]]) {
    amount().onChange({ target: { value } })
    assert.equal(amount()['aria-invalid'], !valid, value)
  }
})
