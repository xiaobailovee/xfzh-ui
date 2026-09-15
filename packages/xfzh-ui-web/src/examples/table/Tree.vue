<script setup lang="ts">
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '名称', align: 'left', headerAlign: 'left' },
  { key: 'count', title: '人数', width: 100 },
  { key: 'lead', title: '负责人' },
]

const data: XfTableRow[] = [
  {
    id: 1,
    name: '产品中心',
    count: 6,
    lead: '周衡',
    children: [
      { id: 11, name: '产品组', count: 3, lead: '周衡' },
      { id: 12, name: '设计组', count: 3, lead: '陈溪' },
    ],
  },
  {
    id: 2,
    name: '研发中心',
    count: 8,
    lead: '林舟',
    children: [
      { id: 21, name: '前端组', count: 4, lead: '林舟' },
      { id: 22, name: '后端组', count: 4, lead: '苏晚' },
    ],
  },
]
</script>

<template>
  <xf-table :columns="columns" :data="data" :toolbar="false" default-expand-all />
</template>
