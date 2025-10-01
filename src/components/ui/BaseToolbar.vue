<script setup lang="ts">
defineProps<{ title?: string }>()
</script>

<template>
  <div class="ui-toolbar">
    <div>{{ title }}</div>
    <div class="ui-spacer"></div>
    <slot />
  </div>
</template>


