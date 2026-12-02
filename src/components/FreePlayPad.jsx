import { midiLabel } from '../data/octaves.js'
import { MAJOR_KEYS, keyDisplay } from '../data/scales.js'
import StackedPiano from './StackedPiano.jsx'

// FREE PLAY on a phone. There is no keyboard to play and no room for the desk's
// panels, so the stack of octave banks is the input and the readout is the top
// of the screen: what is held, named, with the octave on every note.
//
// The phone is a transcribing surface — hear it, find it, name it — so the
// verdict and the way it leads stay, and the teach paragraph and the article
// link stay on the desk where there is room for them.
export default function FreePlayPad({
  keyId,
  onKeyChange,
  showing,
  rawEmpty,
  fn,
  held = [],
  session,
  onStartManual,
}) {
  // While keys are held the chips are the notes he put down, bass up, with the
  // octave the pad actually sounded. After he lifts them the chips fall back to
  // the last chord's pitch classes, as on the desk.
  const chips = held.length
    ? [...held].sort((a, b) => a - b).map((note) => midiLabel(note))
    : showing?.kind === 'chord' && showing.notes
      ? showing.notes
      : []

  const logged = session?.status === 'active'

  return (
    <div className="freeplay freeplay--pad">
      <div className="freeplay__analysis">
        <div className="stage">
          {showing ? (
            <div className={`readout${rawEmpty ? ' readout--held' : ''}`}>
              <span className="readout__kind">
                {showing.kind === 'chord'
                  ? 'CHORD'
                  : showing.kind === 'interval'
                    ? 'INTERVAL'
                    : showing.kind === 'note'
                      ? 'NOTE'
                      : 'NOTES'}
                {rawEmpty ? ' · LAST' : ''}
              </span>

              <span className="readout__name">
                {showing.kind === 'unknown' ? showing.notes.join(' · ') : showing.name}
              </span>

              {showing.kind === 'interval' && (
                <span className="readout__detail">{showing.detail}</span>
              )}

              {chips.length > 0 && (
                <div className="readout__chips">
                  {chips.map((label) => (
                    <span className="notechip" key={label}>
                      {label}
                    </span>
                  ))}
                </div>
              )}

              {showing.kind === 'chord' && showing.equivalents.length > 0 && (
                <span className="readout__detail">= {showing.equivalents.join('  ·  ')}</span>
              )}

              {fn && (
                <div className="fnblock">
                  <div className="fnblock__head">
                    <span className="fnblock__label">{fn.label}</span>
                    <span className={`fnblock__state ${fn.inKey ? 'is-in' : 'is-out'}`}>
                      {fn.inKey ? 'IN KEY' : 'OUTSIDE THE KEY'}
                    </span>
                  </div>
                  {fn.target && <span className="fnblock__target">LEADS TO {fn.target}</span>}
                  <span className="fnblock__key">IN {keyDisplay(keyId)} MAJOR</span>
                </div>
              )}
            </div>
          ) : (
            <p className="stage__msg">HOLD NOTES TO NAME THEM</p>
          )}
        </div>
      </div>

      <div className="freepads">
        {/* The instrument's foot: the key the function is read in, and the
            minutes. One ruled row, so the keys keep the rest. The circle stays
            on the desk — here it would be a page of wheel over the keys. */}
        <div className="padbar">
          <label className="padbar__key">
            <span>KEY</span>
            <select
              className="padbar__select"
              value={keyId}
              onChange={(e) => onKeyChange?.(e.target.value)}
            >
              {MAJOR_KEYS.map((key) => (
                <option key={key.id} value={key.id}>
                  {keyDisplay(key.id)}
                </option>
              ))}
            </select>
          </label>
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
    </div>
  )
}
