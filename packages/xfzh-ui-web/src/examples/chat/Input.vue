<script setup lang="ts">
import { ref } from 'vue'
import { XfChatInput } from '@xfzh/ui'

const value = ref('')
const streaming = ref(false)
const sent = ref('')

function send(text: string) {
  sent.value = text
  streaming.value = true
  window.setTimeout(() => {
    streaming.value = false
  }, 1500)
}
</script>

<template>
  <div class="stack">
    <xf-chat-input
      v-model="value"
      :streaming="streaming"
      show-count
      :max-length="120"
      show-attach
      @send="send"
    />
    <span class="hint">{{ sent ? `已发送：${sent}` : '输入内容后按 Enter 发送，Shift + Enter 换行' }}</span>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hint {
  color: var(--xf-color-text-secondary);
  font-size: var(--xf-font-size-xs);
}
</style>
