<script setup lang="ts">
defineProps<{
  color?: string
  loading?: boolean
  disabled?: boolean
  block?: boolean
  type?: 'button' | 'submit' | 'reset'
  variant?: 'flat' | 'outlined' | 'tonal' | 'text'
}>()
</script>

<template>
  <v-btn
    :color="color || 'primary'"
    :loading="loading"
    :disabled="disabled"
    :block="block"
    :type="type || 'button'"
    :variant="variant || 'flat'"
  >
    <slot />
  </v-btn>
</template>


