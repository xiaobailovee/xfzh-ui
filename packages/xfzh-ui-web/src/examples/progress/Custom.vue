<script setup lang="ts">
import { XfProgress } from 'xfzh-ui-vue'
</script>

<template>
  <div class="progress-demo">
    <xf-progress :percentage="50" :format="(p) => `${p / 2} 关`" />
    <xf-progress :percentage="50" :indeterminate="true" :show-text="false" />
  </div>
</template>

<style scoped>
.progress-demo {
  display: grid;
  gap: 16px;
}
</style>
