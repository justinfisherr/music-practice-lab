import { useCallback, useEffect, useRef, useState } from 'react'
import { useMidiContext } from '../hooks/MidiContext.jsx'
import { BANKS, bankKeys, midiLabel } from '../data/octaves.js'
import { isMuted, playNotes } from '../session/audio.js'

// The phone's free-play keyboard: the one-octave piano, stacked four deep and an
// octave apart. Nothing scrolls and no octave shift hides behind a gesture — the
// whole range is on screen, ruled into banks, each bank named on an ink rail.
//
// Keys hold instead of tapping. A chord is however many fingers he can put down,
// and every press enters the same MIDI note stream as hardware, so the readout
// above grades the pad exactly as it grades a keyboard.
const HOLD_MS = 700 // the keyboard/AT path: one strike, released on a timer

export default function StackedPiano() {
  const midi = useMidiContext()
  const { press: midiPress, release: midiRelease } = midi

  const [held, setHeld] = useState([])
  const heldRef = useRef([])
  const pointersRef = useRef(new Map()) // pointerId -> note
  const timersRef = useRef(new Set())

  const press = useCallback(
    (note) => {
      if (heldRef.current.includes(note)) return
      heldRef.current = [...heldRef.current, note]
      setHeld(heldRef.current)
      midiPress(note)
      if (!isMuted()) playNotes([note])
    },
    [midiPress],
  )

  const release = useCallback(
    (note) => {
      if (!heldRef.current.includes(note)) return
      heldRef.current = heldRef.current.filter((n) => n !== note)
      setHeld(heldRef.current)
      midiRelease(note)
    },
    [midiRelease],
  )

  useEffect(() => {
    const pointers = pointersRef.current
    const timers = timersRef.current

    // Lift anywhere ends the note: a finger that slid off the key still owns it,
    // because touch pointers keep their capture, and a scroll that starts on the
    // pad never does (the pad owns touch-action).
    function onUp(event) {
      const note = pointers.get(event.pointerId)
      if (note == null) return
      pointers.delete(event.pointerId)
      if (![...pointers.values()].includes(note)) release(note)
    }

    // A backgrounded page never delivers pointerup. Sound would ring forever.
    function onHide() {
      if (document.visibilityState !== 'hidden') return
      pointers.clear()
      heldRef.current.forEach((note) => midiRelease(note))
      heldRef.current = []
      setHeld([])
    }

    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      document.removeEventListener('visibilitychange', onHide)
      timers.forEach((id) => clearTimeout(id))
      timers.clear()
      heldRef.current.forEach((note) => midiRelease(note))
      heldRef.current = []
    }
  }, [midiRelease, release])

  function handlers(note) {
    return {
      onPointerDown: (event) => {
        event.preventDefault()
        if (pointersRef.current.has(event.pointerId)) return
        pointersRef.current.set(event.pointerId, note)
        press(note)
      },
      // Enter, Space and an assistive tap fire a click with no pointer detail. A
      // finger already fired on pointerdown, so a click with detail is a duplicate.
      onClick: (event) => {
        if (event.detail !== 0) return
        press(note)
        const id = setTimeout(() => {
          timersRef.current.delete(id)
          release(note)
        }, HOLD_MS)
        timersRef.current.add(id)
      },
      onContextMenu: (event) => event.preventDefault(),
    }
  }

  return (
    <div
      className="banks"
      role="group"
      aria-label="Keyboard, C2 to C5. Keys sound while they are held."
    >
      {BANKS.map((octave) => {
        const keys = bankKeys(octave)
        return (
          <div className="bank" key={octave}>
            <span className="bank__octave" aria-hidden="true">
              {`C${octave}`}
            </span>
            <div className="bank__keys">
              {keys
                .filter((key) => key.white)
                .map((key) => (
                  <button
                    key={key.note}
                    type="button"
                    className={`bank__white${held.includes(key.note) ? ' is-held' : ''}`}
                    aria-label={midiLabel(key.note)}
                    {...handlers(key.note)}
                  >
                    <span className="bank__name">{key.label}</span>
                  </button>
                ))}
              {keys
                .filter((key) => !key.white)
                .map((key) => (
                  <button
                    key={key.note}
                    type="button"
                    className={`bank__black${held.includes(key.note) ? ' is-held' : ''}`}
                    style={{ '--after': key.after }}
                    aria-label={midiLabel(key.note)}
                    {...handlers(key.note)}
                  >
                    <span className="bank__name">{key.label}</span>
                  </button>
                ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
