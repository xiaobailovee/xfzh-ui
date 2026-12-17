<script setup lang="ts">
import { XfChat } from '@xfzh/ui'
import type { XfChatMessageItem } from '@xfzh/ui'

const messages: XfChatMessageItem[] = [
  { id: 1, role: 'system', content: '今天 09:00' },
  { id: 2, role: 'user', content: '这段代码为什么报错？' },
  { id: 3, role: 'assistant', content: '因为 \`props.message\` 未定义为必填。', time: '09:01' },
  { id: 4, role: 'system', content: '会话已归档' },
]
</script>

<template>
  <xf-chat :messages="messages" />
</template>
