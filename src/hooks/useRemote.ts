import { useCallback, useEffect, useState } from 'react'

import { remoteApi } from '../api/remoteApi'
import type {
  ConnectionInput,
  Device,
  RemoteMessage,
  RemoteStatus,
  SamsungRemoteKey,
} from '../types/remote'

const initialStatus: RemoteStatus = {
  connected: false,
  connection: null,
  defaultPort: 8002,
}

const getErrorText = (error: unknown) =>
  error instanceof Error ? error.message : 'Unexpected error'

export function useRemote() {
  const [autoScanComplete, setAutoScanComplete] = useState(false)
  const [busy, setBusy] = useState(false)
  const [devices, setDevices] = useState<Device[]>([])
  const [message, setMessage] = useState<RemoteMessage | null>(null)
  const [status, setStatus] = useState<RemoteStatus>(initialStatus)

  const run = useCallback(
    async <T,>(
      task: () => Promise<T>,
      onSuccess?: (result: T) => void,
      successText?: string,
    ) => {
      setBusy(true)
      setMessage(null)

      try {
        const result = await task()
        onSuccess?.(result)
        if (successText) {
          setMessage({ tone: 'success', text: successText })
        }
      } catch (error) {
        setMessage({ tone: 'error', text: getErrorText(error) })
      } finally {
        setBusy(false)
      }
    },
    [],
  )

  const runCommand = useCallback(
    async <T,>(task: () => Promise<T>, successText?: string) => {
      try {
        await task()
        if (successText) {
          setMessage({ tone: 'success', text: successText })
        }
      } catch (error) {
        setMessage({ tone: 'error', text: getErrorText(error) })
      }
    },
    [],
  )

  useEffect(() => {
    let ignore = false

    remoteApi
      .getStatus()
      .then((nextStatus) => {
        if (!ignore) {
          setStatus(nextStatus)
        }
      })
      .catch((error: unknown) => {
        if (!ignore) {
          setMessage({ tone: 'error', text: getErrorText(error) })
        }
      })

    return () => {
      ignore = true
    }
  }, [])

  useEffect(() => {
    let ignore = false

    remoteApi
      .discover()
      .then(({ devices: discoveredDevices }) => {
        if (!ignore) {
          setDevices(discoveredDevices)
        }
      })
      .catch(() => {
        // Discovery is best-effort on load; manual scan reports errors.
      })
      .finally(() => {
        if (!ignore) {
          setAutoScanComplete(true)
        }
      })

    return () => {
      ignore = true
    }
  }, [])

  const connect = useCallback(
    (connection: ConnectionInput) =>
      run(remoteApi.connect.bind(null, connection), setStatus, 'TV connection saved. Accept the pairing prompt on the TV if it appears.'),
    [run],
  )

  const disconnect = useCallback(
    () => run(remoteApi.disconnect, setStatus, 'Disconnected from TV.'),
    [run],
  )

  const discover = useCallback(
    () =>
      run(
        remoteApi.discover,
        ({ devices: discoveredDevices }) => setDevices(discoveredDevices),
        'Network scan finished.',
      ),
    [run],
  )

  const wake = useCallback(
    () => runCommand(remoteApi.wake, 'Wake command sent.'),
    [runCommand],
  )

  const sendKey = useCallback(
    (key: SamsungRemoteKey) => runCommand(remoteApi.sendKey.bind(null, key)),
    [runCommand],
  )

  return {
    autoScanComplete,
    busy,
    connect,
    devices,
    disconnect,
    discover,
    message,
    sendKey,
    status,
    wake,
  }
}
