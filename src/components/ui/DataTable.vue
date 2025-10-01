<script setup lang="ts">
import { computed, ref, watch } from 'vue'

type Column = { key: string; label: string; sortable?: boolean }

const props = defineProps<{
  columns: Column[]
  rows: any[]
  page: number
  totalPages: number
  itemsPerPage: number
  maxRowsBeforeScroll?: number
}>()

const emit = defineEmits<{
  (e: 'sort', payload: { key: string; order: 'asc' | 'desc' }): void
  (e: 'page-change', page: number): void
  (e: 'items-per-page-change', size: number): void
}>()

const sortKey = ref<string>('')
const sortOrder = ref<'asc' | 'desc'>('desc')

function toggleSort(col: Column) {
  if (!col.sortable) return
  if (sortKey.value !== col.key) {
    sortKey.value = col.key
    sortOrder.value = 'desc'
  } else {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  }
  emit('sort', { key: sortKey.value, order: sortOrder.value })
}

function prevPage() {
  emit('page-change', Math.max(1, props.page - 1))
}
function nextPage() {
  emit('page-change', Math.min(props.totalPages || 1, props.page + 1))
}

const pagesLabel = computed(() => `${props.page} / ${props.totalPages || 1}`)

const tableContainerStyle = computed(() => {
  const maxRows = props.maxRowsBeforeScroll ?? 5
  if (props.rows.length > maxRows) {
    const estimatedRow = 56
    const header = 56
    return {
      overflowY: 'auto',
      overflowX: 'auto',
      maxHeight: `${header + estimatedRow * maxRows}px`
    }
  }
  return { overflowX: 'auto' } as any
})
</script>

<template>
  <div :style="tableContainerStyle">
    <table class="ui-table">
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key" @click="toggleSort(col)" style="cursor: pointer;">
            {{ col.label }}
            <span :style="{ marginLeft: '6px', fontSize: '12px', opacity: sortKey === col.key ? 1 : 0.4 }">
              {{ sortKey === col.key ? (sortOrder === 'asc' ? '▲' : '▼') : '▼' }}
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.id">
          <td v-for="col in columns" :key="col.key">
            <slot :name="`cell-${col.key}`" :row="row">{{ row[col.key] }}</slot>
          </td>
        </tr>
        <tr v-if="rows.length === 0">
          <td :colspan="columns.length">Nenhum registro encontrado.</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="ui-row" style="margin-top: 10px;">
    <div>Items por página:</div>
    <select class="ui-input" style="width:100px;" :value="itemsPerPage" @change="(e: any) => emit('items-per-page-change', Number(e.target.value))">
      <option :value="5">5</option>
      <option :value="10">10</option>
      <option :value="20">20</option>
      <option :value="50">50</option>
    </select>
    <div class="ui-spacer"></div>
    <div>{{ pagesLabel }}</div>
    <button class="ui-button ghost" @click="prevPage">Anterior</button>
    <button class="ui-button ghost" @click="nextPage">Próxima</button>
  </div>
</template>


