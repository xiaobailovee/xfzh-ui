<script setup lang="ts">
import { ref } from 'vue'
import { XfKeyValueEditor } from '@xfzh/ui'
import type { XfKeyValueItem } from '@xfzh/ui'

const items = ref<XfKeyValueItem[]>([
  { key: 'HOST', value: '127.0.0.1' },
  { key: 'PORT', value: '3001', disabled: true },
  { key: 'HOST', value: '0.0.0.0' },
])
</script>

<template>
  <xf-key-value-editor v-model="items" :max="4" add-text="添加环境变量" />
</template>
