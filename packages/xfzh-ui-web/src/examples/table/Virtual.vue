<script setup lang="ts">
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'id', title: '编号', width: 88, sortable: true },
  { key: 'name', title: '姓名', width: 120 },
  { key: 'dept', title: '部门' },
  { key: 'score', title: '绩效', width: 100, sortable: true },
]

const depts = ['设计', '研发', '产品', '运营']
const data: XfTableRow[] = Array.from({ length: 1000 }, (_, i) => ({
  id: i + 1,
  name: `成员 ${i + 1}`,
  dept: depts[i % depts.length],
  score: 70 + (i % 30),
}))
</script>

<template>
  <xf-table :columns="columns" :data="data" :toolbar="false" virtual :height="320" :row-height="40" />
</template>
