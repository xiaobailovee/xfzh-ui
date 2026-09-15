<script setup lang="ts">
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名', width: 88 },
  { key: 'dept', title: '部门' },
  { key: 'role', title: '岗位' },
  { key: 'city', title: '城市' },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', dept: '设计', role: '视觉设计', city: '杭州' },
  { id: 2, name: '林舟', dept: '研发', role: '前端工程师', city: '杭州' },
  { id: 3, name: '苏晚', dept: '研发', role: '后端工程师', city: '上海' },
  { id: 4, name: '周衡', dept: '产品', role: '产品经理', city: '深圳' },
]

function spanMethod({ column, rowIndex }: { column: XfTableColumn; rowIndex: number }) {
  if (column.key === 'dept') {
    if (rowIndex === 1) return { rowspan: 2, colspan: 1 }
    if (rowIndex === 2) return { rowspan: 0, colspan: 0 }
  }
}
</script>

<template>
  <xf-table :columns="columns" :data="data" :toolbar="false" :span-method="spanMethod" border-vertical />
</template>
