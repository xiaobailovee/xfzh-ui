<script setup lang="ts">
import { ref } from 'vue'
import { XfFloatButton } from '@xfzh/ui'

const count = ref(0)
</script>

<template>
  <div class="float-stage">
    <p class="float-stage__hint">点击右下角按钮：{{ count }} 次</p>
    <xf-float-button icon="plus" :right="16" :bottom="16" @click="count += 1" />
  </div>
</template>

<style scoped>
.float-stage {
  position: relative;
  height: 200px;
  overflow: hidden;
  border: 1px solid var(--xf-color-border);
  border-radius: 10px;
  transform: translateZ(0);
}

.float-stage__hint {
  margin: 0;
  padding: 16px;
  color: var(--xf-color-text-secondary);
  font-size: 13px;
}
</style>
