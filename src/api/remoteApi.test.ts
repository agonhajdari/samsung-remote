import { afterEach, describe, expect, it, vi } from 'vitest'

import { remoteApi } from './remoteApi'

describe('remoteApi', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns backend status responses', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        json: () =>
          Promise.resolve({
            connected: false,
            connection: null,
            defaultPort: 8002,
          }),
        ok: true,
      }),
    )

    await expect(remoteApi.getStatus()).resolves.toEqual({
      connected: false,
      connection: null,
      defaultPort: 8002,
    })
  })

  it('uses backend error messages when requests fail', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        json: () => Promise.resolve({ error: 'Connect to a TV first.' }),
        ok: false,
        status: 409,
      }),
    )

    await expect(remoteApi.sendKey('KEY_RED')).rejects.toThrow(
      'Connect to a TV first.',
    )
  })
})
