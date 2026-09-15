<script setup lang="ts">
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名', width: 88 },
  {
    key: 'dept',
    title: '部门',
    filters: [
      { text: '设计', value: '设计' },
      { text: '研发', value: '研发' },
      { text: '产品', value: '产品' },
    ],
  },
  {
    key: 'role',
    title: '岗位',
    filterMultiple: false,
    filters: [
      { text: '视觉设计', value: '视觉设计' },
      { text: '前端工程师', value: '前端工程师' },
      { text: '后端工程师', value: '后端工程师' },
      { text: '产品经理', value: '产品经理' },
    ],
  },
  { key: 'joined', title: '入职日期' },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', dept: '设计', role: '视觉设计', joined: '2023-04-12' },
  { id: 2, name: '林舟', dept: '研发', role: '前端工程师', joined: '2022-11-03' },
  { id: 3, name: '苏晚', dept: '研发', role: '后端工程师', joined: '2024-01-20' },
  { id: 4, name: '周衡', dept: '产品', role: '产品经理', joined: '2021-08-16' },
]
</script>

<template>
  <xf-table :columns="columns" :data="data" :toolbar="false" />
</template>
