<script setup lang="ts">
defineProps<{ text?: string }>()
</script>

<template>
  <div class="ui-alert"><slot>{{ text }}</slot></div>
</template>


