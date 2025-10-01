import api from './axios'

export type CreditLimitUpdatePayload = {
  newLimit: number
  changedBy: string
}

export type CreditLimitResponse = {
  customerId: number
  creditLimit: number
  isVip: boolean
}

export type CreditInfoResponse = {
  customerId: number
  creditLimit: number
  isVip: boolean
  vipMinLimit: number
}

export type Page<T> = {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
}

export type CreditHistoryItem = {
  id: number
  customerId: number
  oldLimit: number
  newLimit: number
  changedBy: string
  changedAt: string
}

export async function fetchCreditLimit(customerId: number): Promise<number> {
  const { data } = await api.get(`/api/v1/credit-limit/${customerId}`)
  return data as number
}

export async function updateCreditLimit(
  customerId: number,
  payload: CreditLimitUpdatePayload
): Promise<CreditLimitResponse> {
  const { data } = await api.put(`/api/v1/credit-limit/${customerId}`, payload)
  return data as CreditLimitResponse
}

export async function fetchCreditHistory(
  customerId: number,
  params: { page?: number; size?: number; sort?: string }
): Promise<Page<CreditHistoryItem>> {
  const { data } = await api.get(`/api/v1/credit-limit/${customerId}/history`, { params })
  return data as Page<CreditHistoryItem>
}

export async function fetchCreditInfo(customerId: number): Promise<CreditInfoResponse> {
  const { data } = await api.get(`/api/v1/credit-limit/${customerId}/info`)
  return data as CreditInfoResponse
}

export async function probeAuth(customerIdForProbe = 1): Promise<void> {
  await api.get(`/api/v1/credit-limit/${customerIdForProbe}`).catch((err) => {
    const status = err?.response?.status
    if (status === 401) {
      throw new Error('Credenciais inválidas')
    }
  })
}

export async function authLogin(payload: { username: string; password: string }): Promise<{ accessToken: string; refreshToken: string; roles?: string[] }>{
  const { data } = await api.post('/auth/login', payload)
  return data
}

export async function authRefresh(refreshToken: string): Promise<{ accessToken: string; refreshToken: string; roles?: string[] }>{
  const { data } = await api.post('/auth/refresh', { refreshToken })
  return data
}


