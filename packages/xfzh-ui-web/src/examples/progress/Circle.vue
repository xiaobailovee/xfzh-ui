<script setup lang="ts">
import { XfProgress } from 'xfzh-ui-vue'
</script>

<template>
  <div class="circle-row">
    <xf-progress type="circle" :percentage="25" />
    <xf-progress type="circle" :percentage="60" status="warning" />
    <xf-progress type="circle" :percentage="100" />
    <xf-progress type="circle" :percentage="80" color="#567d8c" />
  </div>
</template>

<style scoped>
.circle-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
}
</style>
