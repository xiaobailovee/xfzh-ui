<script setup lang="ts">
import { ref } from 'vue'
import { XfKeyValueEditor } from '@xfzh/ui'
import type { XfKeyValueItem } from '@xfzh/ui'

const items = ref<XfKeyValueItem[]>([
  { key: 'Content-Type', value: 'application/json' },
  { key: 'Authorization', value: 'Bearer token' },
])
</script>

<template>
  <xf-key-value-editor v-model="items" key-placeholder="Header 名" value-placeholder="Header 值" />
</template>
