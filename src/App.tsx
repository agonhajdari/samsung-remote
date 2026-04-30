import { ConnectionPanel } from './components/ConnectionPanel'
import { RemotePad } from './components/RemotePad'
import { StatusBar } from './components/StatusBar'
import { useRemote } from './hooks/useRemote'
import './App.css'

function App() {
  const remote = useRemote()

  return (
    <main className="app-shell">
      <section className="remote-workspace" aria-labelledby="app-title">
        <div className="app-header">
          <div>
            <p className="eyebrow">Samsung TV Remote</p>
            <h1 id="app-title">Living room control</h1>
          </div>
          <StatusBar status={remote.status} busy={remote.busy} />
        </div>

        <div className="workspace-grid">
          <ConnectionPanel
            autoScanComplete={remote.autoScanComplete}
            busy={remote.busy}
            devices={remote.devices}
            status={remote.status}
            onConnect={remote.connect}
            onDisconnect={remote.disconnect}
            onDiscover={remote.discover}
          />

          <RemotePad
            disabled={!remote.status.connected || remote.busy}
            onSendKey={remote.sendKey}
            onWake={remote.wake}
          />
        </div>

        {remote.message ? (
          <p className={`notice notice-${remote.message.tone}`}>
            {remote.message.text}
          </p>
        ) : null}
      </section>
    </main>
  )
}

export default App
