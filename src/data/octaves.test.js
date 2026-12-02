import test from 'node:test'
import assert from 'node:assert/strict'
import { BANKS, bankBase, bankKeys, midiLabel, octaveOf } from './octaves.js'

test('C4 is middle C at 60, so a bank base is (octave + 1) * 12', () => {
  assert.equal(bankBase(4), 60)
  assert.equal(bankBase(2), 36)
  assert.equal(bankBase(5), 72)
})

test('the stack covers C2 to B5, top bank first', () => {
  assert.deepEqual(BANKS, [5, 4, 3, 2])
  const lowest = bankBase(BANKS[BANKS.length - 1])
  const highest = bankBase(BANKS[0]) + 11
  assert.equal(lowest, 36)
  assert.equal(highest, 83)
  assert.equal(midiLabel(lowest), 'C2')
  assert.equal(midiLabel(highest), 'B5')
})

test('labels carry the octave the pad is asking about', () => {
  assert.equal(midiLabel(60), 'C4')
  assert.equal(midiLabel(61), 'C#4')
  assert.equal(midiLabel(69), 'A4')
  assert.equal(midiLabel(36), 'C2')
  assert.equal(octaveOf(83), 5)
})

test('a bank is seven whites and five blacks, blacks after the right white', () => {
  const keys = bankKeys(3)
  assert.equal(keys.length, 12)
  assert.equal(keys.filter((k) => k.white).length, 7)
  assert.deepEqual(
    keys.filter((k) => !k.white).map((k) => [k.label, k.after]),
    [
      ['C#3', 0],
      ['Eb3', 1],
      ['Gb3', 3],
      ['Ab3', 4],
      ['Bb3', 5],
    ],
  )
  assert.deepEqual(
    keys.filter((k) => k.white).map((k) => k.label),
    ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
  )
})
