<script setup lang="ts">
import { XfCodeBlock } from '@xfzh/ui'

const longLine = `const config = { host: '127.0.0.1', port: 3001, endpoint: '/api/v1/records', timeout: 15000, retry: 3, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer token-value' } }`
</script>

<template>
  <xf-code-block :code="longLine" language="json" :wrap="true" :show-line-numbers="false" :max-height="120" />
</template>
