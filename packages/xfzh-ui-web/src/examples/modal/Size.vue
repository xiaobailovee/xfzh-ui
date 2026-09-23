<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal, XfSlider, XfSpace } from 'xfzh-ui-vue'
import type { XfModalSize } from 'xfzh-ui-vue'

const open = ref(false)
const size = ref<XfModalSize>('md')
const width = ref(520)

const sizes: { value: XfModalSize; label: string; width: number }[] = [
  { value: 'sm', label: '小', width: 400 },
  { value: 'md', label: '中', width: 520 },
  { value: 'lg', label: '大', width: 720 },
  { value: 'xl', label: '超大', width: 920 },
]

function pick(next: (typeof sizes)[number]) {
  size.value = next.value
  width.value = next.width
  open.value = true
}
</script>

<template>
  <div class="doc-demo-play">
    <xf-space wrap>
      <xf-button v-for="item in sizes" :key="item.value" size="sm" :type="size === item.value ? 'primary' : 'default'" @click="pick(item)">
        {{ item.label }}
      </xf-button>
    </xf-space>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">宽度 {{ width }}px</span>
      <xf-slider v-model="width" :min="320" :max="960" />
    </div>
    <xf-modal v-model="open" title="调整尺寸" :size="size" :width="width">
      预设尺寸会改变宽度和内边距，滑块可以继续指定精确宽度。
    </xf-modal>
  </div>
</template>
