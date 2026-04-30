import { LoaderCircle, MonitorCheck, MonitorX } from 'lucide-react'

import type { RemoteStatus } from '../types/remote'

type StatusBarProps = {
  busy: boolean
  status: RemoteStatus
}

export function StatusBar({ busy, status }: StatusBarProps) {
  const label = status.connected
    ? `Connected to ${status.connection?.ip}`
    : 'Not connected'

  return (
    <div className="status-bar" aria-live="polite">
      {busy ? (
        <LoaderCircle aria-hidden="true" className="spin" size={18} />
      ) : status.connected ? (
        <MonitorCheck aria-hidden="true" size={18} />
      ) : (
        <MonitorX aria-hidden="true" size={18} />
      )}
      <span>{label}</span>
    </div>
  )
}
