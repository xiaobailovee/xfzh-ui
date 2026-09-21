<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfSpace, XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名' },
  { key: 'dept', title: '部门' },
  { key: 'role', title: '岗位' },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', dept: '设计', role: '视觉设计' },
  { id: 2, name: '林舟', dept: '研发', role: '前端工程师' },
  { id: 3, name: '苏晚', dept: '研发', role: '后端工程师' },
]

const size = ref<'sm' | 'md' | 'lg'>('md')
</script>

<template>
  <div class="doc-demo-play">
    <xf-table :columns="columns" :data="data" :toolbar="false" :size="size" />
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">尺寸</span>
      <xf-space>
        <xf-button
          v-for="item in (['sm', 'md', 'lg'] as const)"
          :key="item"
          size="sm"
          :type="size === item ? 'primary' : 'default'"
          @click="size = item"
        >
          {{ item }}
        </xf-button>
      </xf-space>
    </div>
  </div>
</template>
