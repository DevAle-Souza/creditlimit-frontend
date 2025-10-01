import { defineStore } from 'pinia'

export type ToastKind = 'success' | 'error' | 'info'

export type Toast = {
  id: number
  kind: ToastKind
  message: string
  timeoutMs?: number
}

let nextId = 1

export const useToastStore = defineStore('toast', {
  state: () => ({
    items: [] as Toast[]
  }),
  actions: {
    push(kind: ToastKind, message: string, timeoutMs = 3500) {
      const id = nextId++
      this.items.push({ id, kind, message, timeoutMs })
      if (timeoutMs > 0) {
        setTimeout(() => this.remove(id), timeoutMs)
      }
    },
    remove(id: number) {
      this.items = this.items.filter(t => t.id !== id)
    },
    clear() { this.items = [] }
  }
})


