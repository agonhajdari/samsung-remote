import { ApiError } from './errors.js'
import { RemoteService } from './remoteService.js'

const remoteService = new RemoteService()

const requireMethod = (actual, expected) => {
  if (actual !== expected) {
    throw new ApiError(405, `Expected ${expected}.`)
  }
}

export const router = async ({ body, method, path }) => {
  if (path === '/api/status') {
    requireMethod(method, 'GET')
    return remoteService.getStatus()
  }

  if (path === '/api/connect') {
    requireMethod(method, 'POST')
    return remoteService.connect(body)
  }

  if (path === '/api/disconnect') {
    requireMethod(method, 'POST')
    return remoteService.disconnect()
  }

  if (path === '/api/discover') {
    requireMethod(method, 'POST')
    return remoteService.discover()
  }

  if (path === '/api/wake') {
    requireMethod(method, 'POST')
    return remoteService.wake()
  }

  if (path === '/api/key') {
    requireMethod(method, 'POST')
    return remoteService.sendKey(body.key)
  }

  throw new ApiError(404, 'Not found')
}
