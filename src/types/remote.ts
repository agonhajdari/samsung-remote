export type ConnectionInput = {
  ip: string
  mac?: string
  port?: string | number
}

export type Connection = {
  ip: string
  mac: string
  port: number
}

export type RemoteStatus = {
  connected: boolean
  connection: Connection | null
  defaultPort: number
}

export type Device = {
  ip: string
  mac: string
  friendlyName?: string
}

export type RemoteMessage = {
  text: string
  tone: 'error' | 'success'
}

export type SamsungRemoteKey =
  | 'KEY_CHDOWN'
  | 'KEY_CHUP'
  | 'KEY_CYAN'
  | 'KEY_DOWN'
  | 'KEY_ENTER'
  | 'KEY_GREEN'
  | 'KEY_HOME'
  | 'KEY_LEFT'
  | 'KEY_MENU'
  | 'KEY_MUTE'
  | 'KEY_RED'
  | 'KEY_RETURN'
  | 'KEY_RIGHT'
  | 'KEY_SOURCE'
  | 'KEY_UP'
  | 'KEY_VOLDOWN'
  | 'KEY_VOLUP'
  | 'KEY_YELLOW'
