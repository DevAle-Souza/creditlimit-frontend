<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { fetchCreditLimit, fetchCreditHistory, updateCreditLimit, fetchCreditInfo, type CreditLimitUpdatePayload, type CreditHistoryItem } from '../lib/creditApi'
import { useToastStore } from '../stores/toast'
import { useAuthStore } from '../stores/auth'
import BaseToolbar from '../components/ui/BaseToolbar.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import BaseInput from '../components/ui/BaseInput.vue'
import BaseAlert from '../components/ui/BaseAlert.vue'
import DataTable from '../components/ui/DataTable.vue'
import { User, Wallet, PlusCircle } from 'lucide-vue-next'

const customerId = ref<number | null>(null)
const page = ref(0)
const size = ref(10)
const sort = ref('changedAt,desc')

const queryClient = useQueryClient()
const auth = useAuthStore()

const limitQuery = useQuery({
  enabled: () => Boolean(customerId.value && auth.isAuthenticated),
  queryKey: () => ['credit-limit', customerId.value, auth.username],
  queryFn: () => fetchCreditLimit(customerId.value as number)
})

const infoQuery = useQuery({
  enabled: () => Boolean(customerId.value && auth.isAuthenticated),
  queryKey: () => ['credit-info', customerId.value, auth.username],
  queryFn: () => fetchCreditInfo(customerId.value as number),
  staleTime: 1000 * 60
})

const limitValue = computed(() => {
  const info = (infoQuery as any).data?.value
  if (info && typeof info.creditLimit === 'number') return info.creditLimit
  const d: any = (limitQuery as any).data?.value
  return typeof d === 'number' ? d : ''
})

const isVip = computed(() => Boolean((infoQuery as any).data?.value?.isVip))
const vipMinLimit = computed(() => (infoQuery as any).data?.value?.vipMinLimit ?? null)

const historyQuery = useQuery({
  enabled: () => Boolean(customerId.value && auth.isAuthenticated),
  queryKey: () => ['credit-history', customerId.value, page.value, size.value, sort.value, auth.username],
  queryFn: () => fetchCreditHistory(customerId.value as number, { page: page.value, size: size.value, sort: sort.value })
})

const updateMutation = useMutation({
  mutationFn: (payload: CreditLimitUpdatePayload) => updateCreditLimit(customerId.value as number, payload),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['credit-limit'] })
    queryClient.invalidateQueries({ queryKey: ['credit-history'] })
    const toast = useToastStore()
    toast.push('success', 'Limite atualizado com sucesso!')
  }
})

const newLimit = ref<number | null>(null)

const historyItems = computed(() => (historyQuery as any).data?.value?.content ?? [])
const currentPage = computed(() => ((historyQuery as any).data?.value?.number ?? page.value) + 1)
const totalPages = computed(() => (historyQuery as any).data?.value?.totalPages ?? 1)
const totalElements = computed(() => (historyQuery as any).data?.value?.totalElements ?? 0)

function submitUpdate() {
  if (customerId.value == null || newLimit.value == null) return
  const payload: CreditLimitUpdatePayload = {
    newLimit: newLimit.value,
    changedBy: auth.username
  }
  const toast = useToastStore()
  updateMutation.mutate(payload, {
    onError: (err: any) => {
      const msg = err?.response?.data?.message || err?.message || 'Falha ao atualizar limite'
      toast.push('error', msg)
    }
  })
}

watch(() => auth.username, () => {
  queryClient.invalidateQueries({ queryKey: ['credit-limit'] })
  queryClient.invalidateQueries({ queryKey: ['credit-history'] })
})

watch(customerId, () => {
  page.value = 0
})

watch(size, () => {
  page.value = 0
})

function handleLogout() {
  auth.logout()
  window.location.href = '/login'
}

function errorMessage(err: unknown): string {
  if (!err) return ''
  if (typeof err === 'string') return err
  const anyErr = err as any
  const status = anyErr?.response?.status
  const data = anyErr?.response?.data
  const msgFromErrors = data?.errors ? Object.values(data.errors).join(' | ') : ''
  const backendMsg = data?.message || msgFromErrors || anyErr?.message
  if (backendMsg) return backendMsg
  if (status) return `Erro ${status}`
  return 'Erro inesperado.'
}
</script>

<template>
  <div>
    <BaseToolbar title="Gestão de Limite de Crédito">
      <div style="margin-right:12px; opacity:.8">{{ auth.username || 'Não autenticado' }}</div>
      <BaseButton @click="handleLogout">Sair</BaseButton>
    </BaseToolbar>

    <!-- Cards de métricas (inspirado no shadcn dashboard) -->
    <div class="stat-grid" style="margin-top:16px;">
      <div class="stat-card">
        <div class="stat-title">Limite atual</div>
        <div class="stat-value">{{ limitValue ? Number(limitValue).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '-' }}</div>
        <div class="stat-hint">Cliente {{ customerId || '-' }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-title">Status do cliente</div>
        <div class="stat-value">{{ isVip ? 'VIP' : 'Comum' }}</div>
        <div class="stat-hint" v-if="isVip && vipMinLimit">Mínimo: {{ Number(vipMinLimit).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-title">Registros no período</div>
        <div class="stat-value">{{ historyItems.length }}</div>
        <div class="stat-hint">Página {{ currentPage }} de {{ totalPages }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-title">Total de registros</div>
        <div class="stat-value">{{ totalElements }}</div>
        <div class="stat-hint">No histórico deste cliente</div>
      </div>
      
    </div>

    <div style="margin-top:16px;" class="ui-card">
      <div class="ui-card-body">
        
        <div class="ui-grid cols-3">
          <div>
            <BaseInput v-model="customerId" type="number" label="ID do Cliente" placeholder="ex.: 1" :icon="User" required />
          </div>
          <div>
            <BaseInput :model-value="limitValue" label="Limite atual" :readonly="true" :icon="Wallet" />
          </div>
          <div>
            <BaseInput v-model="newLimit" type="number" :label="isVip ? `Novo limite (mínimo ${vipMinLimit})` : 'Novo limite'" placeholder="ex.: 1500" :icon="PlusCircle" :min="isVip ? vipMinLimit : undefined" :step="50" />
          </div>
        </div>
        <div style="margin-top:12px; display:flex; gap:12px; align-items:center;">
          <BaseButton v-if="auth.roles.includes('CREDIT_LIMIT_ADMIN')" @click="submitUpdate">Atualizar Limite</BaseButton>
          <span v-else class="ui-muted">Sem permissão para atualizar limites!</span>
        </div>
      </div>
    </div>

    <div class="ui-card" style="margin-top:24px;">
      <div class="ui-card-header">Histórico de Alterações</div>
      <div class="ui-card-body">
        
        <DataTable
          :columns="[
            { key: 'changedAt', label: 'Alterado em', sortable: true },
            { key: 'changedBy', label: 'Alterado por' },
            { key: 'oldLimit', label: 'Antigo', sortable: true },
            { key: 'newLimit', label: 'Novo', sortable: true },
            { key: 'status', label: 'Status' }
          ]"
          :rows="historyItems.map(h => ({ ...h, status: 'OK' }))"
          :page="currentPage"
          :total-pages="totalPages"
          :items-per-page="size"
          :max-rows-before-scroll="5"
          @sort="({ key, order }) => { sort = `${key},${order}` }"
          @page-change="(p) => { page = p - 1 }"
          @items-per-page-change="(s) => { size = s }"
        >
          <template #cell-changedAt="{ row }">{{ new Date(row.changedAt).toLocaleString() }}</template>
          <template #cell-oldLimit="{ row }">{{ row.oldLimit.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}</template>
          <template #cell-newLimit="{ row }">{{ row.newLimit.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }}</template>
          <template #cell-status>
            <span class="pill">OK</span>
          </template>
        </DataTable>
      </div>
    </div>
  </div>
</template>


