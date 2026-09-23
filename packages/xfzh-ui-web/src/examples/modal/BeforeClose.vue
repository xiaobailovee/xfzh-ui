<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal } from 'xfzh-ui-vue'
import type { XfModalCloseReason } from 'xfzh-ui-vue'

const open = ref(false)
const title = ref('')
const hint = ref('')

function beforeClose(reason: XfModalCloseReason) {
  if (reason === 'ok' || reason === 'cancel') return true
  if (title.value.trim()) {
    hint.value = ''
    return true
  }
  hint.value = '请先填写标题。确定或取消仍可关闭。'
  return false
}
</script>

<template>
  <xf-button type="primary" @click="open = true">关闭前检查</xf-button>
  <xf-modal v-model="open" title="新建札记" footer :before-close="beforeClose">
    <input v-model="title" class="doc-modal-input" placeholder="札记标题" />
    <p v-if="hint" class="doc-modal-hint">{{ hint }}</p>
    <p v-else>未填写标题时，关闭按钮、遮罩和 Esc 不会关闭。</p>
  </xf-modal>
</template>
