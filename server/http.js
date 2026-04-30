import { createServer } from 'node:http'

import { ApiError, toErrorMessage } from './errors.js'

const readJson = (request) =>
  new Promise((resolve, reject) => {
    let body = ''

    request.on('data', (chunk) => {
      body += chunk
    })

    request.on('end', () => {
      if (!body) {
        resolve({})
        return
      }

      try {
        resolve(JSON.parse(body))
      } catch {
        reject(new ApiError(400, 'Request body must be valid JSON.'))
      }
    })

    request.on('error', reject)
  })

const sendJson = (response, statusCode, payload) => {
  response.writeHead(statusCode, {
    'content-type': 'application/json; charset=utf-8',
  })
  response.end(JSON.stringify(payload))
}

export const createApiServer = (router) =>
  createServer(async (request, response) => {
    const url = new URL(request.url ?? '/', 'http://localhost')

    if (!url.pathname.startsWith('/api')) {
      sendJson(response, 404, { error: 'Not found' })
      return
    }

    try {
      const body = await readJson(request)
      const payload = await router({
        body,
        method: request.method ?? 'GET',
        path: url.pathname,
      })

      sendJson(response, 200, payload)
    } catch (error) {
      const statusCode = error instanceof ApiError ? error.statusCode : 500
      sendJson(response, statusCode, { error: toErrorMessage(error) })
    }
  })
