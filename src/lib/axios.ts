import axios from 'axios'
import { env } from './env'

type ErrorResponseBody = {
  success?: boolean
  message?: string
}

function getStoredToken(): string | null {
  if (typeof window === 'undefined') {
    return null
  }

  const persistedAuth = window.localStorage.getItem('auth-store')

  if (persistedAuth) {
    try {
      const parsed = JSON.parse(persistedAuth) as { state?: { token?: string | null } }

      if (parsed.state?.token) {
        return parsed.state.token
      }
    } catch {
      return null
    }
  }

  return window.localStorage.getItem('accessToken')
}

const api = axios.create({
  baseURL: env.apiUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = getStoredToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const responseData = error.response?.data as ErrorResponseBody | undefined
    const message = responseData?.message ?? error.message ?? 'Request failed'

    if (error.response?.status === 401 && typeof window !== 'undefined') {
      window.localStorage.removeItem('auth-store')
      window.localStorage.removeItem('accessToken')
    }

    return Promise.reject(new Error(message))
  },
)

export default api
