<script setup lang="ts">
import { ref } from 'vue'
import { XfSwitch, XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名', width: 100 },
  { key: 'dept', title: '部门' },
  { key: 'role', title: '岗位' },
]

const data: XfTableRow[] = [
  {
    id: 1,
    name: '陈溪',
    dept: '设计',
    role: '视觉设计',
    phone: '13800001111',
    email: 'chenxi@example.com',
  },
  {
    id: 2,
    name: '林舟',
    dept: '研发',
    role: '前端工程师',
    phone: '13800002222',
    email: 'linzhou@example.com',
  },
  {
    id: 3,
    name: '苏晚',
    dept: '研发',
    role: '后端工程师',
    phone: '13800003333',
    email: 'suwan@example.com',
  },
]

const expandRowByClick = ref(false)
</script>

<template>
  <div class="doc-demo-play">
    <xf-table
      :columns="columns"
      :data="data"
      :toolbar="false"
      expandable
      :expand-row-by-click="expandRowByClick"
    >
      <template #expand="{ row }">
        <p>电话：{{ row.phone }}</p>
        <p>邮箱：{{ row.email }}</p>
      </template>
    </xf-table>
    <div class="doc-demo-toolbar">
      <label class="doc-demo-field">
        <span>点击行展开</span>
        <xf-switch v-model="expandRowByClick" />
      </label>
    </div>
  </div>
</template>
