import { midiLabel } from '../data/octaves.js'
import StackedPiano from './StackedPiano.jsx'

// FREE PLAY on a phone. There is no keyboard to play, so the octave stack is the
// whole surface: the keys take the screen and nothing above them may move.
//
// The name of what is held rides in the instrument's foot row at a fixed height,
// never in a block of its own — a readout that grows pushed the keys up under
// his hands every time he put a chord down. What he is holding is answered by a
// line that was already there.
export default function FreePlayPad({ showing, held = [], session, onStartManual }) {
  // While keys are held the notes are the ones he put down, bass up, with the
  // octave the pad actually sounded. After he lifts them they fall back to the
  // last chord's pitch classes, as on the desk.
  const chips = held.length
    ? [...held].sort((a, b) => a - b).map((note) => midiLabel(note))
    : showing?.kind === 'chord' && showing.notes
      ? showing.notes
      : []

  const name = showing
    ? showing.kind === 'unknown'
      ? showing.notes.join(' · ')
      : showing.name
    : null

  const logged = session?.status === 'active'

  return (
    <div className="freeplay freeplay--pad">
      <div className="padbar" aria-live="polite">
        <span className="padbar__now">
          <span className={`padbar__name${name ? '' : ' is-idle'}`}>{name || 'HOLD NOTES'}</span>
          {chips.length > 0 && <span className="padbar__notes">{chips.join(' ')}</span>}
        </span>
        <button
          type="button"
          className="padbar__btn"
          onClick={() => onStartManual?.('FREE PLAY')}
          disabled={!onStartManual || logged}
        >
          {logged ? 'LOGGING' : 'START SESSION'}
        </button>
      </div>

      <StackedPiano />
    </div>
  )
}
