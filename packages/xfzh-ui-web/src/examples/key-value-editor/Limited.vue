<script setup lang="ts">
import { ref } from 'vue'
import { XfKeyValueEditor } from '@xfzh/ui'
import type { XfKeyValueItem } from '@xfzh/ui'

const items = ref<XfKeyValueItem[]>([
  { key: 'TITLE', value: '项目名称' },
  { key: 'LOCALE', value: 'zh-CN', disabled: true },
  { key: 'TITLE', value: '重复的键名' },
])
</script>

<template>
  <xf-key-value-editor v-model="items" :max="4" add-text="添加环境变量" />
</template>
