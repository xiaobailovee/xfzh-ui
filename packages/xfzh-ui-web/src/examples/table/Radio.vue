<script setup lang="ts">
import { ref } from 'vue'
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名', width: 88 },
  { key: 'dept', title: '部门' },
  { key: 'role', title: '岗位' },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', dept: '设计', role: '视觉设计' },
  { id: 2, name: '林舟', dept: '研发', role: '前端工程师' },
  { id: 3, name: '苏晚', dept: '研发', role: '后端工程师' },
  { id: 4, name: '周衡', dept: '产品', role: '产品经理' },
]

const selectedKeys = ref<Array<string | number>>([])
</script>

<template>
  <xf-table
    v-model:selected-keys="selectedKeys"
    :columns="columns"
    :data="data"
    selection
    selection-type="radio"
    :toolbar="false"
  />
</template>
