<script setup lang="ts">
import { XfSkeleton } from 'xfzh-ui-vue'
</script>

<template>
  <div class="skeleton-mix">
    <xf-skeleton avatar :rows="2" />
    <xf-skeleton :title="false" :rows="4" size="sm" />
    <xf-skeleton avatar :rows="3" size="lg" :animated="false" />
  </div>
</template>

<style scoped>
.skeleton-mix {
  display: grid;
  gap: 24px;
}
</style>
