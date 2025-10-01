<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  modelValue?: string | number | null
  label?: string
  type?: string
  icon?: string
  readonly?: boolean
  loading?: boolean
}>()

const emit = defineEmits(['update:modelValue'])

const innerType = computed(() => props.type || 'text')

function update(value: any) {
  emit('update:modelValue', value)
}
</script>

<template>
  <v-text-field
    :model-value="modelValue as any"
    :label="label"
    :type="innerType"
    :prepend-inner-icon="icon"
    :readonly="readonly"
    :loading="loading"
    @update:model-value="update"
  />
  
</template>


