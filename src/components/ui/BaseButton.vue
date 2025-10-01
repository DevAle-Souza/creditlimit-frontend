<script setup lang="ts">
defineProps<{ disabled?: boolean; loading?: boolean; type?: 'button' | 'submit' }>()
</script>

<template>
  <button class="ui-button" :disabled="disabled || loading" :type="type || 'button'">
    <slot />
  </button>
</template>


