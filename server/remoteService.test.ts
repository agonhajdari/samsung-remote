import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from './errors.js'
import { RemoteService } from './remoteService.js'

const samsungMocks = vi.hoisted(() => ({
  disconnect: vi.fn(),
  getAwakeSamsungDevices: vi.fn(),
  sendKey: vi.fn(),
  wakeTV: vi.fn(),
  SamsungTvRemote: vi.fn(),
}))

vi.mock('samsung-tv-remote', () => ({
  getAwakeSamsungDevices: samsungMocks.getAwakeSamsungDevices,
  Keys: {
    KEY_CYAN: 'KEY_CYAN',
    KEY_GREEN: 'KEY_GREEN',
    KEY_RED: 'KEY_RED',
    KEY_UP: 'KEY_UP',
    KEY_YELLOW: 'KEY_YELLOW',
  },
  SamsungTvRemote: samsungMocks.SamsungTvRemote,
}))

samsungMocks.SamsungTvRemote.mockImplementation(function SamsungTvRemoteMock() {
  return {
    disconnect: samsungMocks.disconnect,
    sendKey: samsungMocks.sendKey,
    wakeTV: samsungMocks.wakeTV,
  }
})

describe('RemoteService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('connects with the default Samsung port when no port is provided', () => {
    const service = new RemoteService()

    const status = service.connect({ ip: ' 192.168.1.50 ' })

    expect(status).toEqual({
      connected: true,
      connection: {
        ip: '192.168.1.50',
        mac: '',
        port: 8002,
      },
      defaultPort: 8002,
    })
    expect(samsungMocks.SamsungTvRemote).toHaveBeenCalledWith(
      expect.objectContaining({
        ip: '192.168.1.50',
        port: 8002,
      }),
    )
  })

  it('rejects empty IP addresses', () => {
    const service = new RemoteService()

    expect(() => service.connect({ ip: ' ' })).toThrow(ApiError)
    expect(() => service.connect({ ip: ' ' })).toThrow('TV IP address is required.')
  })

  it('rejects invalid port values', () => {
    const service = new RemoteService()

    expect(() => service.connect({ ip: '192.168.1.50', port: 'nope' })).toThrow(
      'Port must be a number between 1 and 65535.',
    )
  })

  it('requires a connection before sending keys', async () => {
    const service = new RemoteService()

    await expect(service.sendKey('KEY_RED')).rejects.toThrow(
      'Connect to a TV before sending commands.',
    )
  })

  it('rejects unknown keys after connection', async () => {
    const service = new RemoteService()
    service.connect({ ip: '192.168.1.50' })

    await expect(service.sendKey('KEY_NOT_REAL')).rejects.toThrow(
      'Unknown Samsung remote key: KEY_NOT_REAL',
    )
  })

  it('sends known keys through samsung-tv-remote', async () => {
    const service = new RemoteService()
    service.connect({ ip: '192.168.1.50' })

    await expect(service.sendKey('KEY_RED')).resolves.toEqual({
      key: 'KEY_RED',
      ok: true,
    })
    expect(samsungMocks.sendKey).toHaveBeenCalledWith('KEY_RED')
  })
})
