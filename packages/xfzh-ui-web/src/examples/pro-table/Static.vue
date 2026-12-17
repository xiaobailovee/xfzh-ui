<script setup lang="ts">
import { XfProTable, type XfTableColumn, type XfTableRow } from '@xfzh/ui'

const columns: XfTableColumn[] = [
  { key: 'name', title: '服务' },
  { key: 'port', title: '端口', width: 100 },
  { key: 'status', title: '状态' },
]
const data: XfTableRow[] = [
  { id: 1, name: 'xfzh-ops', port: 3210, status: '运行中' },
  { id: 2, name: 'xfzh-animation', port: 3001, status: '运行中' },
  { id: 3, name: 'redis', port: 6379, status: '运行中' },
]
</script>

<template>
  <xf-pro-table :searchable="false" :columns="columns" :data="data" />
</template>
