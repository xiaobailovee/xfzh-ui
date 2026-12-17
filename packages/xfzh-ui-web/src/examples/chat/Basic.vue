<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfChat, XfChatInput } from '@xfzh/ui'
import type { XfChatMessageItem } from '@xfzh/ui'

const messages = ref<XfChatMessageItem[]>([
  { id: 1, role: 'user', content: '帮我总结一下这周的 AI 新闻', time: '09:01' },
  {
    id: 2,
    role: 'assistant',
    content: '这周的主线是 **AI 从对话走向执行**：\n\n- 新旗舰模型发布\n- 电脑操控产品出圈\n- 监管与安全同步收紧',
    time: '09:01',
  },
])
const input = ref('')
let seed = 2

function send(value: string) {
  messages.value = [...messages.value, { id: ++seed, role: 'user', content: value, time: '刚刚' }]
  const id = ++seed
  messages.value = [...messages.value, { id, role: 'assistant', content: '收到，这是示例回复。', status: 'streaming' }]
  window.setTimeout(() => {
    const target = messages.value.find((m) => m.id === id)
    if (target) target.status = 'done'
  }, 1200)
}
</script>

<template>
  <div class="chat-box">
    <xf-chat :messages="messages" />
    <xf-chat-input v-model="input" @send="send" />
  </div>
</template>

<style scoped>
.chat-box {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 360px;
}
.xf-chat {
  flex: 1;
  min-height: 0;
  border: 1px solid var(--xf-color-border);
  border-radius: var(--xf-radius-m);
  background: var(--xf-color-bg-muted);
}
</style>
