<script setup lang="ts">
defineProps<{ title?: string }>()
</script>

<template>
  <v-toolbar color="primary" dark>
    <v-toolbar-title>{{ title }}</v-toolbar-title>
    <v-spacer />
    <slot />
  </v-toolbar>
</template>


