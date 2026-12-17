<script setup lang="ts">
import { XfLogViewer } from '@xfzh/ui'

const logs = [
  '2026-12-17 09:00:01 INFO  app started',
  '2026-12-17 09:00:04 INFO  loaded 128 records from cache',
  '2026-12-17 09:01:12 WARN  slow render took 820ms: /components/table',
  '2026-12-17 09:02:30 ERROR request failed: timeout /api/items',
  '2026-12-17 09:02:31 INFO  retry in 3s',
  '2026-12-17 09:02:35 INFO  request succeeded',
]
</script>

<template>
  <xf-log-viewer title="应用日志" :logs="logs" :height="260" />
</template>
