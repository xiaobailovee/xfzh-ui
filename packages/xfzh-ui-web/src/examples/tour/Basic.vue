<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfTour } from 'xfzh-ui-vue'
import type { XfTourStep } from 'xfzh-ui-vue'

const open = ref(false)

const steps: XfTourStep[] = [
  { target: '.tour-box-a', title: '第一步', description: '卡片会自动出现在目标元素旁边，遮罩挖孔高亮目标。', placement: 'bottom' },
  { target: '.tour-box-b', title: '第二步', description: '每个步骤都可以指定不同的目标元素与方向。', placement: 'right' },
  { title: '准备好了', description: '这一步没有指定目标元素，卡片会在页面居中展示。' },
]
</script>

<template>
  <xf-button type="primary" @click="open = true">开始引导</xf-button>
  <div class="tour-row">
    <div class="tour-box tour-box-a">目标 A</div>
    <div class="tour-box tour-box-b">目标 B</div>
  </div>
  <xf-tour v-model="open" :steps="steps" />
</template>

<style scoped>
.tour-row {
  display: flex;
  gap: 24px;
  margin-top: 16px;
}

.tour-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  height: 96px;
  border: 1px dashed var(--xf-color-primary);
  border-radius: var(--xf-radius-m);
  color: var(--xf-color-primary);
}
</style>
