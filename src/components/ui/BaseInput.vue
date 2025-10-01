<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ 
  modelValue?: string | number | null; 
  label?: string; 
  type?: string; 
  readonly?: boolean; 
  placeholder?: string; 
  icon?: any; 
  min?: number; 
  step?: number; 
  required?: boolean 
}>()
const emit = defineEmits(['update:modelValue'])

const isEmpty = computed(() => props.required && (props.modelValue === null || props.modelValue === '' || typeof props.modelValue === 'undefined'))

function onInput(e: Event) {
  const t = e.target as HTMLInputElement
  if ((props.type || 'text') === 'number') {
    const val = t.value === '' ? null : Number(t.value)
    emit('update:modelValue', Number.isNaN(val as number) ? null : val)
  } else {
    emit('update:modelValue', t.value)
  }
}
</script>

<template>
  <label class="ui-label" v-if="label">{{ label }}<span v-if="required" class="req">*</span></label>
  <div class="ui-input-wrapper" :class="{ 'has-icon': !!icon }">
    <component v-if="icon" :is="icon" class="ui-input-icon" />
    <input class="ui-input" :class="{ error: isEmpty }" :type="props.type || 'text'" :value="props.modelValue as any" :readonly="props.readonly" :placeholder="props.placeholder" :min="props.min" :step="props.step" @input="onInput" />
  </div>
  <div v-if="isEmpty" class="ui-hint-error">Campo obrigatório</div>
</template>


