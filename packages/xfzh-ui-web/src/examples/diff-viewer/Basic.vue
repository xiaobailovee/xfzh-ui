<script setup lang="ts">
import { XfDiffViewer } from '@xfzh/ui'

const oldText = `server {
  listen 80;
  server_name ui.xfzh.top;
  root /usr/xfzh/ui;
}`
const newText = `server {
  listen 443 ssl;
  server_name ui.xfzh.top;
  root /usr/xfzh/ui;
  gzip on;
}`
</script>

<template>
  <xf-diff-viewer :old-text="oldText" :new-text="newText" title="nginx.conf" :labels="['旧配置', '新配置']" />
</template>
