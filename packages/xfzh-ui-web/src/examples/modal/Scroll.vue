<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal } from 'xfzh-ui-vue'

const open = ref(false)
const paragraphs = [
  '弹窗高度超过视口时，标题栏和底部保持不动，中间内容自行滚动。',
  '可以把较长的说明、列表或表单放在内容区。',
  '滚动不会带动页面本身，打开期间页面滚动会被锁住。',
  '内容结束后仍可从关闭按钮或底部按钮离开。',
  '再留几段文字，方便直接看到滚动条。',
  '最后一段。向下滚动即可确认标题栏没有跟着走。',
]
</script>

<template>
  <xf-button type="primary" @click="open = true">打开长内容</xf-button>
  <xf-modal v-model="open" title="阅读" footer>
    <p v-for="(text, index) in paragraphs" :key="index">{{ text }}</p>
  </xf-modal>
</template>
