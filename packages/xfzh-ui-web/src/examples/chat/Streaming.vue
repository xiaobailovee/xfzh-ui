<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfChatMessage } from '@xfzh/ui'

const messages = ref([
  { id: 1, role: 'assistant' as const, content: '正在整理要点：', status: 'done' as const },
  { id: 2, role: 'assistant' as const, content: '第一点，树形控件终于支持拖拽排序。', status: 'streaming' as const },
  { id: 3, role: 'assistant' as const, content: '第三点连接超时，请稍后重试。', status: 'error' as const, error: '网络连接中断' },
])
</script>

<template>
  <xf-chat-message
    v-for="message in messages"
    :key="message.id"
    :role="message.role"
    :content="message.content"
    :status="message.status"
    :error="message.error"
  />
</template>
