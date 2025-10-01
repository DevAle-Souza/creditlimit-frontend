<script setup lang="ts">
import { useToastStore } from '../../stores/toast'
const toast = useToastStore()
</script>

<template>
  <div style="position: fixed; top: 16px; right: 16px; z-index: 9999; display: flex; flex-direction: column; gap: 10px;">
    <div v-for="t in toast.items" :key="t.id" :class="['ui-toast', `ui-toast--${t.kind}`]">
      <div class="ui-toast__content">{{ t.message }}</div>
      <button class="ui-toast__close" @click="toast.remove(t.id)">×</button>
    </div>
  </div>
</template>


