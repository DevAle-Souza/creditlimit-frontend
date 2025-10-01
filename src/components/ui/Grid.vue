<script setup lang="ts">
defineProps<{ align?: string; justify?: string }>()
</script>

<template>
  <v-container>
    <v-row :align="align" :justify="justify">
      <slot />
    </v-row>
  </v-container>
</template>


