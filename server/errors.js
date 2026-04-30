export class ApiError extends Error {
  constructor(statusCode, message) {
    super(message)
    this.name = 'ApiError'
    this.statusCode = statusCode
  }
}

export const toErrorMessage = (error) => {
  if (error instanceof Error) {
    return error.message
  }

  return 'Unexpected error'
}
