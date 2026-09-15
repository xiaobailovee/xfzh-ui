<script setup lang="ts">
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名', width: 88 },
  {
    key: 'org',
    title: '组织',
    children: [
      { key: 'dept', title: '部门' },
      { key: 'role', title: '岗位' },
    ],
  },
  {
    key: 'job',
    title: '任职',
    children: [
      { key: 'jobNo', title: '工号', width: 108 },
      { key: 'joined', title: '入职日期' },
    ],
  },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', dept: '设计', role: '视觉设计', jobNo: 'XF-1001', joined: '2023-04-12' },
  { id: 2, name: '林舟', dept: '研发', role: '前端工程师', jobNo: 'XF-1002', joined: '2022-11-03' },
  { id: 3, name: '苏晚', dept: '研发', role: '后端工程师', jobNo: 'XF-1003', joined: '2024-01-20' },
  { id: 4, name: '周衡', dept: '产品', role: '产品经理', jobNo: 'XF-1004', joined: '2021-08-16' },
]
</script>

<template>
  <xf-table :columns="columns" :data="data" :toolbar="false" border-vertical />
</template>
