<script setup lang="ts">
defineProps<{ type?: 'error' | 'success' | 'warning' | 'info'; text?: string }>()
</script>

<template>
  <v-alert :type="type || 'info'" variant="tonal">
    <slot>{{ text }}</slot>
  </v-alert>
</template>


