<script setup lang="ts">
defineProps<{ title?: string }>()
</script>

<template>
  <div class="ui-card">
    <div class="ui-card-header" v-if="title">{{ title }}</div>
    <div class="ui-card-body">
      <slot />
    </div>
  </div>
</template>


