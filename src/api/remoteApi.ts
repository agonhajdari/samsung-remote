import type {
  ConnectionInput,
  Device,
  RemoteStatus,
  SamsungRemoteKey,
} from '../types/remote'

type ApiErrorResponse = {
  error?: string
}

const requestJson = async <T>(
  path: string,
  options: RequestInit = {},
): Promise<T> => {
  const response = await fetch(path, {
    headers: {
      'content-type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const payload = (await response.json().catch(() => ({}))) as ApiErrorResponse
    throw new Error(payload.error ?? `Request failed with ${response.status}`)
  }

  return response.json() as Promise<T>
}

export const remoteApi = {
  getStatus: () => requestJson<RemoteStatus>('/api/status'),

  connect: (connection: ConnectionInput) =>
    requestJson<RemoteStatus>('/api/connect', {
      method: 'POST',
      body: JSON.stringify(connection),
    }),

  disconnect: () =>
    requestJson<RemoteStatus>('/api/disconnect', {
      method: 'POST',
    }),

  discover: () =>
    requestJson<{ devices: Device[] }>('/api/discover', {
      method: 'POST',
    }),

  wake: () =>
    requestJson<{ ok: true }>('/api/wake', {
      method: 'POST',
    }),

  sendKey: (key: SamsungRemoteKey) =>
    requestJson<{ ok: true; key: SamsungRemoteKey }>('/api/key', {
      method: 'POST',
      body: JSON.stringify({ key }),
    }),
}
