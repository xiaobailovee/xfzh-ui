<script setup lang="ts">
import { XfJsonViewer } from '@xfzh/ui'

const data = { app: 'xfzh', version: '1.2.0', author: 'XF', links: { npm: 'https://npmjs.com', site: 'https://ui.xfzh.top' } }
</script>

<template>
  <xf-json-viewer :data="data" default-collapsed :show-count="true" />
</template>
