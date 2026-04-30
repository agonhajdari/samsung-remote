export const serverConfig = {
  host: process.env.API_HOST ?? '127.0.0.1',
  port: Number(process.env.API_PORT ?? 5174),
  appName: process.env.TV_REMOTE_NAME ?? 'Samsung Web Remote',
}
