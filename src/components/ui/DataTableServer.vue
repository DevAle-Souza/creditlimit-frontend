<script setup lang="ts">
defineProps<{
  loading?: boolean
  items: any[]
  itemsLength: number
  itemsPerPage: number
  page: number
}>()

const emit = defineEmits(['update:page', 'update:items-per-page', 'update:sort-by'])
</script>

<template>
  <v-data-table-server
    :loading="loading"
    :items="items"
    :items-length="itemsLength"
    :items-per-page="itemsPerPage"
    :page="page"
    item-value="id"
    @update:page="(p) => emit('update:page', p)"
    @update:items-per-page="(ipp) => emit('update:items-per-page', ipp)"
    @update:sort-by="(s) => emit('update:sort-by', s)"
  >
    <slot />
  </v-data-table-server>
</template>


