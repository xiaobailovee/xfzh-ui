<script setup lang="ts">
import { XfLogViewer } from '@xfzh/ui'
import type { XfLogEntry } from '@xfzh/ui'

// 以对象数组传入时，可直接指定每条日志的级别与时间，无需从文本中解析
const entries: XfLogEntry[] = [
  { time: '09:00:01', level: 'info', message: 'nginx -t passed' },
  { time: '09:00:02', level: 'warn', message: 'certificate expires in 21 days' },
  { time: '09:00:03', level: 'error', message: 'upstream timeout 127.0.0.1:3001' },
  { time: '09:00:05', message: 'plain heartbeat line' },
]
</script>

<template>
  <xf-log-viewer title="运维事件" :logs="entries" :height="200" :wrap="true" :show-line-numbers="false" />
</template>
