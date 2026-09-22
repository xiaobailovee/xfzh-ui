<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfSpace, XfTabs } from 'xfzh-ui-vue'
import type { XfTabPosition } from 'xfzh-ui-vue'

const position = ref<XfTabPosition>('top')
const items = [
  { name: 'a', label: '札记', content: '内容区会跟随标签位置排布。' },
  { name: 'b', label: '文库', content: '左侧与右侧为纵向标签。' },
]
</script>

<template>
  <div class="doc-demo-play">
    <xf-space>
      <xf-button :type="position === 'top' ? 'primary' : 'default'" size="sm" @click="position = 'top'">上</xf-button>
      <xf-button :type="position === 'right' ? 'primary' : 'default'" size="sm" @click="position = 'right'">右</xf-button>
      <xf-button :type="position === 'bottom' ? 'primary' : 'default'" size="sm" @click="position = 'bottom'">下</xf-button>
      <xf-button :type="position === 'left' ? 'primary' : 'default'" size="sm" @click="position = 'left'">左</xf-button>
    </xf-space>
    <xf-tabs :tab-position="position" :items="items" />
  </div>
</template>
