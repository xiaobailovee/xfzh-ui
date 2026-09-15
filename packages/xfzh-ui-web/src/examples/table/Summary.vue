<script setup lang="ts">
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '项目' },
  { key: 'qty', title: '数量', align: 'right', headerAlign: 'right' },
  { key: 'amount', title: '金额', align: 'right', headerAlign: 'right' },
]

const names = ['设计外包', '服务器', '软件许可', '差旅', '办公用品']

const data: XfTableRow[] = Array.from({ length: 25 }, (_, index) => ({
  id: index + 1,
  name: `${names[index % names.length]} ${Math.floor(index / names.length) + 1}`,
  qty: (index % 9) + 1,
  amount: 1800 + index * 420,
}))
</script>

<template>
  <xf-table
    :columns="columns"
    :data="data"
    :toolbar="false"
    show-summary
    :pagination="{ pageSize: 10, pageSizeOptions: [10, 20, 50, 100] }"
  />
</template>
