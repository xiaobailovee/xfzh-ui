<script setup lang="ts">
import { XfLogViewer } from '@xfzh/ui'

const logs = [
  '2026-12-17 09:00:01 INFO  service started on 127.0.0.1:3001',
  '2026-12-17 09:00:04 INFO  connected to sqlite archive',
  '2026-12-17 09:01:12 WARN  slow query took 820ms: select * from records',
  '2026-12-17 09:02:30 ERROR request failed: ECONNRESET 127.0.0.1:3001',
  '2026-12-17 09:02:31 INFO  retry connection in 3s',
  '2026-12-17 09:02:35 INFO  reconnected',
]
</script>

<template>
  <xf-log-viewer title="服务日志" :logs="logs" :height="260" />
</template>
