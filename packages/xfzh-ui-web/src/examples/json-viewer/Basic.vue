<script setup lang="ts">
import { XfJsonViewer } from '@xfzh/ui'

const data = {
  id: 'xfzh-ops',
  running: true,
  port: 3210,
  tags: ['ops', 'fastify', 'mysql'],
  nested: { cpu: 12.4, memory: 76.1, disks: [{ mount: '/', used: 47 }] },
  cert: null,
}
</script>

<template>
  <xf-json-viewer :data="data" root-name="service" :default-expand-depth="2" />
</template>
