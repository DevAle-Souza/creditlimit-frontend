<script setup lang="ts">
defineProps<{ title?: string }>()
</script>

<template>
  <v-card>
    <v-card-title v-if="title">{{ title }}</v-card-title>
    <v-card-text>
      <slot />
    </v-card-text>
  </v-card>
</template>


