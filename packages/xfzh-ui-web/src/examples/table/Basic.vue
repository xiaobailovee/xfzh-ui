<script setup lang="ts">
import { ref } from 'vue'
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名', width: 88 },
  { key: 'jobNo', title: '工号', width: 108 },
  { key: 'dept', title: '部门' },
  { key: 'role', title: '岗位' },
  { key: 'joined', title: '入职日期', width: 120 },
]

const data = ref<XfTableRow[]>([
  { id: 1, name: '陈溪', jobNo: 'XF-1001', dept: '设计', role: '视觉设计', joined: '2023-04-12' },
  { id: 2, name: '林舟', jobNo: 'XF-1002', dept: '研发', role: '前端工程师', joined: '2022-11-03' },
  { id: 3, name: '苏晚', jobNo: 'XF-1003', dept: '研发', role: '后端工程师', joined: '2024-01-20' },
  { id: 4, name: '周衡', jobNo: 'XF-1004', dept: '产品', role: '产品经理', joined: '2021-08-16' },
])

const loading = ref(false)

function onRefresh() {
  loading.value = true
  window.setTimeout(() => {
    loading.value = false
  }, 600)
}
</script>

<template>
  <xf-table
    title="员工列表"
    :columns="columns"
    :data="data"
    :loading="loading"
    @refresh="onRefresh"
  />
</template>
