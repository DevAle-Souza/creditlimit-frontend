import axios from 'axios'
import { useAuthStore } from '../stores/auth'
import pinia from '../plugins/pinia'
import { authRefresh } from './creditApi'
import { toast } from 'vue-sonner'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL as string

export const api = axios.create({
  baseURL: apiBaseUrl
})

api.interceptors.request.use((config) => {
  const auth = useAuthStore(pinia)
  const authorization = auth.authorizationHeader
  if (authorization) {
    config.headers = config.headers ?? {}
    config.headers['Authorization'] = authorization
  }
  return config
})

let isRefreshing = false
let pendingQueue: Array<{ resolve: (token: string) => void; reject: (err: any) => void }> = []

function processQueue(error: any, token: string | null = null) {
  pendingQueue.forEach((p) => {
    if (error) p.reject(error)
    else if (token) p.resolve(token)
  })
  pendingQueue = []
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    const status = error?.response?.status
    const auth = useAuthStore(pinia)

    if (status === 401 && auth.refreshToken && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          pendingQueue.push({
            resolve: (token: string) => {
              originalRequest.headers['Authorization'] = `Bearer ${token}`
              resolve(api(originalRequest))
            },
            reject
          })
        })
      }

      originalRequest._retry = true
      isRefreshing = true
      try {
        const { accessToken, refreshToken, roles } = await authRefresh(auth.refreshToken)
        auth.setTokens(accessToken, refreshToken, roles)
        processQueue(null, accessToken)
        originalRequest.headers['Authorization'] = `Bearer ${accessToken}`
        return api(originalRequest)
      } catch (err) {
        processQueue(err, null)
        auth.logout()
        if (typeof window !== 'undefined') {
          window.location.href = '/login?unauthorized=1'
        }
        return Promise.reject(err)
      } finally {
        isRefreshing = false
      }
    }

    if (status === 403) {
      const message = error?.response?.data?.message || 'Usuário não tem permissão para esta ação'
      toast.error(message)
    }

    if (status === 401) {
      auth.logout()
      if (typeof window !== 'undefined') {
        window.location.href = '/login?unauthorized=1'
      }
    }
    return Promise.reject(error)
  }
)

export default api


