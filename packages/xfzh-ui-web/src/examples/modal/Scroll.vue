<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal } from '@xfzh/ui'

const open = ref(false)
const paragraphs = [
  '弹窗高度超过视口时，标题栏与底部保持固定，中间内容区域独立滚动。',
  '内容区可放置较长的说明文字、列表或表单。',
  '滚动仅作用于内容区，页面本身不会随之滚动；弹窗打开期间页面滚动将被锁定。',
  '阅读完成后可通过关闭按钮或底部按钮退出。',
  '此处补充数段文字，用于展示滚动条的显示效果。',
  '最后一段。向下滚动可确认标题栏位置保持不变。',
]
</script>

<template>
  <xf-button type="primary" @click="open = true">打开长内容</xf-button>
  <xf-modal v-model="open" title="阅读" footer>
    <p v-for="(text, index) in paragraphs" :key="index">{{ text }}</p>
  </xf-modal>
</template>
