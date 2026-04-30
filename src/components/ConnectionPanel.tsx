import type { FormEvent } from 'react'
import { Cable, Power, Radar, Unplug } from 'lucide-react'

import type { ConnectionInput, Device, RemoteStatus } from '../types/remote'

type ConnectionPanelProps = {
  autoScanComplete: boolean
  busy: boolean
  devices: Device[]
  status: RemoteStatus
  onConnect: (connection: ConnectionInput) => Promise<void>
  onDisconnect: () => Promise<void>
  onDiscover: () => Promise<void>
}

export function ConnectionPanel({
  autoScanComplete,
  busy,
  devices,
  status,
  onConnect,
  onDisconnect,
  onDiscover,
}: ConnectionPanelProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    void onConnect({
      ip: String(formData.get('ip') ?? ''),
      mac: String(formData.get('mac') ?? ''),
      port: String(formData.get('port') ?? ''),
    })
  }

  const handleDeviceClick = (device: Device) => {
    void onConnect({
      ip: device.ip,
      mac: device.mac,
      port: String(status.defaultPort),
    })
  }

  return (
    <section className="panel" aria-labelledby="connection-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Connection</p>
          <h2 id="connection-title">TV address</h2>
        </div>
        <button
          className="icon-button"
          disabled={busy}
          onClick={() => void onDiscover()}
          title="Find awake Samsung TVs"
          type="button"
        >
          <Radar aria-hidden="true" size={20} />
          <span className="sr-only">Find awake Samsung TVs</span>
        </button>
      </div>

      <form className="connection-form" onSubmit={handleSubmit}>
        <label>
          IP address
          <input
            autoComplete="off"
            defaultValue={status.connection?.ip ?? ''}
            name="ip"
            placeholder="192.168.1.80"
            required
          />
        </label>

        <div className="field-row">
          <label>
            Port
            <input
              defaultValue={status.connection?.port ?? status.defaultPort}
              inputMode="numeric"
              name="port"
              placeholder={String(status.defaultPort)}
            />
          </label>
          <label>
            MAC for wake
            <input
              autoComplete="off"
              defaultValue={status.connection?.mac ?? ''}
              name="mac"
              placeholder="optional"
            />
          </label>
        </div>

        <div className="button-row">
          <button className="primary-button" disabled={busy} type="submit">
            <Cable aria-hidden="true" size={18} />
            Connect
          </button>
          <button
            className="secondary-button"
            disabled={busy || !status.connected}
            onClick={() => void onDisconnect()}
            type="button"
          >
            <Unplug aria-hidden="true" size={18} />
            Disconnect
          </button>
        </div>
      </form>

      <div className="connection-note">
        <Power aria-hidden="true" size={16} />
        Port defaults to {status.defaultPort}. Try 8001 for some 2016 models or
        55000 for legacy TVs.
      </div>

      {devices.length > 0 ? (
        <div className="device-list" aria-label="Discovered TVs">
          {devices.map((device) => (
            <button
              key={`${device.ip}-${device.mac}`}
              className="device-button"
              onClick={() => handleDeviceClick(device)}
              type="button"
            >
              <span>{device.friendlyName || device.ip}</span>
              <small>{device.ip}</small>
            </button>
          ))}
        </div>
      ) : autoScanComplete ? (
        <p className="scan-empty">No awake Samsung TVs found automatically.</p>
      ) : null}
    </section>
  )
}
