import { defineStore } from 'pinia'
import { jwtDecode } from 'jwt-decode'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    username: '' as string,
    password: '' as string,
    isVerified: false as boolean,
    accessToken: '' as string,
    refreshToken: '' as string,
    roles: [] as string[]
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.accessToken && state.isVerified),
    authorizationHeader: (state) => {
      if (!state.accessToken) return ''
      return `Bearer ${state.accessToken}`
    }
  },
  actions: {
    login(username: string, password: string) {
      this.username = username
      this.password = password
    },
    markVerified() { this.isVerified = true },
    setTokens(accessToken: string, refreshToken: string, rolesFromApi?: string[]) {
      this.accessToken = accessToken
      this.refreshToken = refreshToken
      try {
        const decoded: any = jwtDecode(accessToken)
        const raw = decoded?.roles ?? decoded?.authorities ?? decoded?.scope ?? []
        let parsed: string[] = []
        if (Array.isArray(raw)) {
          parsed = raw.map((r: any) => String(r))
        } else if (typeof raw === 'string') {
          parsed = raw.split(/[\s,]+/).map((r) => r.trim()).filter(Boolean)
        } else if (raw != null) {
          parsed = [String(raw)]
        }
        this.roles = rolesFromApi && rolesFromApi.length ? rolesFromApi : parsed
      } catch {
        this.roles = rolesFromApi && rolesFromApi.length ? rolesFromApi : []
      }
      if (refreshToken) localStorage.setItem('refreshToken', refreshToken)
    },
    loadFromStorage() {
      const rt = localStorage.getItem('refreshToken') || ''
      if (rt) this.refreshToken = rt
    },
    logout() {
      this.username = ''
      this.password = ''
      this.isVerified = false
      this.accessToken = ''
      this.refreshToken = ''
      this.roles = []
      localStorage.removeItem('refreshToken')
    }
  }
})


