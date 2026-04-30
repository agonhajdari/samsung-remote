import {
  getAwakeSamsungDevices,
  Keys,
  SamsungTvRemote,
} from 'samsung-tv-remote'

import { serverConfig } from './config.js'
import { ApiError } from './errors.js'

const DEFAULT_PORT = 8002
const DEFAULT_TIMEOUT = 5000
const KNOWN_KEYS = new Set(Object.keys(Keys))

const normalizeConnection = ({ ip, mac, port }) => {
  if (typeof ip !== 'string' || ip.trim().length === 0) {
    throw new ApiError(400, 'TV IP address is required.')
  }

  const normalizedPort =
    port === undefined || port === null || port === ''
      ? DEFAULT_PORT
      : Number(port)

  if (!Number.isInteger(normalizedPort) || normalizedPort < 1 || normalizedPort > 65535) {
    throw new ApiError(400, 'Port must be a number between 1 and 65535.')
  }

  return {
    ip: ip.trim(),
    mac: typeof mac === 'string' ? mac.trim() : '',
    port: normalizedPort,
  }
}

const createRemote = (connection) =>
  new SamsungTvRemote({
    ip: connection.ip,
    mac: connection.mac || undefined,
    name: serverConfig.appName,
    port: connection.port,
    timeout: DEFAULT_TIMEOUT,
  })

export class RemoteService {
  #connection = null
  #remote = null

  getStatus() {
    return {
      connected: Boolean(this.#remote && this.#connection),
      connection: this.#connection,
      defaultPort: DEFAULT_PORT,
    }
  }

  connect(input) {
    const connection = normalizeConnection(input)
    this.#remote?.disconnect()
    this.#remote = createRemote(connection)
    this.#connection = connection

    return this.getStatus()
  }

  disconnect() {
    this.#remote?.disconnect()
    this.#remote = null
    this.#connection = null

    return this.getStatus()
  }

  async discover() {
    return {
      devices: await getAwakeSamsungDevices(900),
    }
  }

  async wake() {
    const remote = this.#requireRemote()

    if (!this.#connection?.mac) {
      throw new ApiError(400, 'MAC address is required to wake the TV.')
    }

    await remote.wakeTV()
    return { ok: true }
  }

  async sendKey(key) {
    const remote = this.#requireRemote()

    if (typeof key !== 'string' || !KNOWN_KEYS.has(key)) {
      throw new ApiError(400, `Unknown Samsung remote key: ${String(key)}`)
    }

    await remote.sendKey(key)
    return { ok: true, key }
  }

  #requireRemote() {
    if (!this.#remote) {
      throw new ApiError(409, 'Connect to a TV before sending commands.')
    }

    return this.#remote
  }
}
