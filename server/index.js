import { serverConfig } from './config.js'
import { createApiServer } from './http.js'
import { router } from './routes.js'

const server = createApiServer(router)

server.listen(serverConfig.port, serverConfig.host, () => {
  console.log(
    `Samsung remote API listening on http://${serverConfig.host}:${serverConfig.port}`,
  )
})
