<script setup lang="ts">
import { ref } from 'vue'
import { XfQueryFilter } from '@xfzh/ui'
import type { XfQueryField } from '@xfzh/ui'

const fields: XfQueryField[] = [
  { name: 'keyword', label: '关键字', placeholder: '名称 / 编号' },
  { name: 'status', label: '状态', type: 'select', options: [{ label: '启用', value: 'on' }, { label: '停用', value: 'off' }] },
  { name: 'date', label: '创建日期', type: 'date' },
  { name: 'owner', label: '负责人' },
  { name: 'tag', label: '标签' },
  { name: 'region', label: '区域', type: 'select', options: [{ label: '华东', value: 'east' }, { label: '华北', value: 'north' }] },
]
const model = ref<Record<string, unknown>>({})
const last = ref('')
function onSearch(value: Record<string, unknown>) {
  last.value = JSON.stringify(value)
}
</script>

<template>
  <div class="stack">
    <xf-query-filter v-model="model" :fields="fields" @search="onSearch" />
    <span class="hint">{{ last ? `最近一次查询：${last}` : '点击查询后显示提交的参数' }}</span>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.hint {
  color: var(--xf-color-text-secondary);
  font-size: var(--xf-font-size-xs);
  word-break: break-all;
}
</style>
