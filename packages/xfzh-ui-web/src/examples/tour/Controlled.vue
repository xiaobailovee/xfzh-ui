<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfTour } from 'xfzh-ui-vue'
import type { XfTourStep } from 'xfzh-ui-vue'

const open = ref(false)
const current = ref(0)

const steps: XfTourStep[] = [
  { target: '.tour-demo-target', title: '受控步骤', description: '顶部文字显示当前步骤下标。', placement: 'right' },
  { title: '第二步', description: '也可以不指定目标元素，卡片会居中展示。' },
]

function handle(index: number) {
  current.value = index
}
</script>

<template>
  <xf-button type="primary" @click="open = true">打开受控引导</xf-button>
  <div class="tour-demo-target">演示目标</div>
  <p class="tour-demo-current">当前步骤：{{ current }}</p>
  <xf-tour v-model="open" :steps="steps" :current="current" @update:current="handle" @close="current = 0" />
</template>

<style scoped>
.tour-demo-target {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 16px;
  width: 180px;
  height: 96px;
  border: 1px dashed var(--xf-color-primary);
  border-radius: var(--xf-radius-m);
  color: var(--xf-color-primary);
}

.tour-demo-current {
  margin: 16px 0 0;
  font-size: var(--xf-font-size-s);
  color: var(--xf-color-text-secondary);
}
</style>
