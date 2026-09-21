<script setup lang="ts">
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名', width: 88 },
  { key: 'address', title: '地址', ellipsis: true, align: 'left', headerAlign: 'left' },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', address: '杭州市西湖区西溪路 100 号设计中心 A 座' },
  { id: 2, name: '林舟', address: '杭州市余杭区文一西路 969 号研发园 3 号楼' },
  { id: 3, name: '苏晚', address: '上海市徐汇区漕溪北路 18 号科技大厦' },
]
</script>

<template>
  <xf-table :columns="columns" :data="data" :toolbar="false" show-overflow-tooltip />
</template>
