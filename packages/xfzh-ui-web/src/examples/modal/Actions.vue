<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal } from 'xfzh-ui-vue'
import type { XfModalAction } from 'xfzh-ui-vue'

const open = ref(false)

const actions: XfModalAction[] = [
  { key: 'later', label: '稍后' },
  { key: 'draft', label: '存草稿', plain: true, icon: 'save', close: true },
  { key: 'preview', label: '预览', disabled: true },
  { key: 'remove', label: '删除', type: 'danger', text: true, close: true },
]
</script>

<template>
  <xf-button type="primary" @click="open = true">自定义按钮</xf-button>
  <xf-modal v-model="open" title="整理札记" :actions="actions">
    底部按钮由 actions 决定：文案、类型、图标、禁用，以及点击后是否关闭。未标记关闭的按钮会留在弹窗里。
  </xf-modal>
</template>
