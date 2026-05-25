const BASE_URL = import.meta.env.VITE_API_URL || 'https://jsonplaceholder.typicode.com'

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

export async function submitContactForm(payload) {
  const response = await fetch(`${BASE_URL}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    let errorData = null
    try {
      errorData = await response.json()
    } catch {
      // ignore parse error
    }
    throw new ApiError(
      `Request failed with status ${response.status}`,
      response.status,
      errorData
    )
  }

  return response.json()
}
