<script setup lang="ts">
defineProps<{ cols?: string | number; sm?: string | number; md?: string | number }>()
</script>

<template>
  <v-col :cols="cols" :sm="sm" :md="md">
    <slot />
  </v-col>
</template>


