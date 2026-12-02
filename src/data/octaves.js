import { NOTE_NAMES } from './diminishedChords.js'

// The free-play keyboard's banks: one octave each, stacked on the screen the way
// a shelf stacks — highest bank on top, lowest at the thumb. MIDI 60 is C4, so a
// bank's base note is (octave + 1) * 12 and C2 is 36.
export const BANKS = [5, 4, 3, 2]

// The seven white pitch classes in keyboard order; a black key sits after the
// white at this index, which is also its position on the white-key grid.
export const WHITE_PCS = [0, 2, 4, 5, 7, 9, 11]

export function bankBase(octave) {
  return (octave + 1) * 12
}

export function octaveOf(note) {
  return Math.floor(note / 12) - 1
}

// A note with its octave, e.g. 48 -> "C3". The pad is the one surface where the
// octave is part of the answer, so it names notes the way a chart does.
export function midiLabel(note) {
  const pc = ((note % 12) + 12) % 12
  return `${NOTE_NAMES[pc]}${octaveOf(note)}`
}

// One bank's twelve keys in chromatic order. `after` is the index of the white
// key a black sits on the rule of, matching PianoKeys.
export function bankKeys(octave) {
  const base = bankBase(octave)
  return Array.from({ length: 12 }, (_, pc) => {
    const white = WHITE_PCS.includes(pc)
    return {
      note: base + pc,
      pc,
      white,
      after: white ? null : WHITE_PCS.indexOf(pc - 1),
      label: white ? NOTE_NAMES[pc] : midiLabel(base + pc),
    }
  })
}
