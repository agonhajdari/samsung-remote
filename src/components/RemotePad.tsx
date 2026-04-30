import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Home,
  List,
  Minus,
  Power,
  RotateCcw,
  Settings,
  Volume1,
  Volume2,
} from 'lucide-react'

import { RemoteButton } from './RemoteButton'
import type { SamsungRemoteKey } from '../types/remote'

type RemotePadProps = {
  disabled: boolean
  onSendKey: (key: SamsungRemoteKey) => Promise<void>
  onWake: () => Promise<void>
}

export function RemotePad({ disabled, onSendKey, onWake }: RemotePadProps) {
  const send = (key: SamsungRemoteKey) => {
    void onSendKey(key)
  }

  return (
    <section className="remote-panel" aria-label="Samsung remote control">
      <div className="remote-topbar">
        <RemoteButton label="Wake TV" onClick={() => void onWake()} variant="danger">
          <Power aria-hidden="true" size={20} />
        </RemoteButton>
        <RemoteButton disabled={disabled} label="Home" onClick={() => send('KEY_HOME')}>
          <Home aria-hidden="true" size={20} />
        </RemoteButton>
        <RemoteButton disabled={disabled} label="Menu" onClick={() => send('KEY_MENU')}>
          <Settings aria-hidden="true" size={20} />
        </RemoteButton>
      </div>

      <div className="dpad" aria-label="Directional pad">
        <RemoteButton disabled={disabled} label="Up" onClick={() => send('KEY_UP')}>
          <ArrowUp aria-hidden="true" size={24} />
        </RemoteButton>
        <RemoteButton disabled={disabled} label="Left" onClick={() => send('KEY_LEFT')}>
          <ArrowLeft aria-hidden="true" size={24} />
        </RemoteButton>
        <RemoteButton disabled={disabled} label="OK" onClick={() => send('KEY_ENTER')}>
          OK
        </RemoteButton>
        <RemoteButton disabled={disabled} label="Right" onClick={() => send('KEY_RIGHT')}>
          <ArrowRight aria-hidden="true" size={24} />
        </RemoteButton>
        <RemoteButton disabled={disabled} label="Down" onClick={() => send('KEY_DOWN')}>
          <ArrowDown aria-hidden="true" size={24} />
        </RemoteButton>
      </div>

      <div className="remote-actions">
        <RemoteButton disabled={disabled} label="Back" onClick={() => send('KEY_RETURN')}>
          <RotateCcw aria-hidden="true" size={20} />
        </RemoteButton>
        <RemoteButton disabled={disabled} label="Source" onClick={() => send('KEY_SOURCE')}>
          <List aria-hidden="true" size={20} />
        </RemoteButton>
      </div>

      <div className="color-buttons" aria-label="Color buttons">
        <RemoteButton
          className="color-button color-button-red"
          disabled={disabled}
          label="Red A"
          onClick={() => send('KEY_RED')}
        >
          A
        </RemoteButton>
        <RemoteButton
          className="color-button color-button-green"
          disabled={disabled}
          label="Green B"
          onClick={() => send('KEY_GREEN')}
        >
          B
        </RemoteButton>
        <RemoteButton
          className="color-button color-button-yellow"
          disabled={disabled}
          label="Yellow C"
          onClick={() => send('KEY_YELLOW')}
        >
          C
        </RemoteButton>
        <RemoteButton
          className="color-button color-button-blue"
          disabled={disabled}
          label="Blue D"
          onClick={() => send('KEY_CYAN')}
        >
          D
        </RemoteButton>
      </div>

      <div className="remote-slabs">
        <RemoteButton disabled={disabled} label="Volume down" onClick={() => send('KEY_VOLDOWN')} variant="wide">
          <Volume1 aria-hidden="true" size={20} />
          Vol
          <Minus aria-hidden="true" size={16} />
        </RemoteButton>
        <RemoteButton disabled={disabled} label="Volume up" onClick={() => send('KEY_VOLUP')} variant="wide">
          <Volume2 aria-hidden="true" size={20} />
          Vol+
        </RemoteButton>
        <RemoteButton disabled={disabled} label="Mute" onClick={() => send('KEY_MUTE')} variant="wide">
          Mute
        </RemoteButton>
        <RemoteButton disabled={disabled} label="Channel up" onClick={() => send('KEY_CHUP')} variant="wide">
          CH+
        </RemoteButton>
        <RemoteButton disabled={disabled} label="Channel down" onClick={() => send('KEY_CHDOWN')} variant="wide">
          CH-
        </RemoteButton>
      </div>
    </section>
  )
}
