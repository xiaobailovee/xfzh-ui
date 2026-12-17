<script setup lang="ts">
import { XfProTable, type XfProTableParams, type XfTableColumn, type XfTableRow } from '@xfzh/ui'
import type { XfQueryField } from '@xfzh/ui'

const roles = ['设计', '研发', '产品', '运营']
const allRows: XfTableRow[] = Array.from({ length: 43 }, (_, i) => ({
  id: i + 1,
  name: `成员 ${String(i + 1).padStart(2, '0')}`,
  role: roles[i % roles.length],
  dept: i % 3 === 0 ? '平台' : i % 3 === 1 ? '业务' : '职能',
}))

const fields: XfQueryField[] = [
  { name: 'keyword', label: '姓名', placeholder: '搜索成员姓名' },
  { name: 'role', label: '岗位', type: 'select', options: roles.map((role) => ({ label: role, value: role })) },
  { name: 'dept', label: '部门', type: 'select', options: ['平台', '业务', '职能'].map((dept) => ({ label: dept, value: dept })) },
]

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名' },
  { key: 'role', title: '岗位' },
  { key: 'dept', title: '部门' },
]

async function request(params: XfProTableParams) {
  await new Promise((resolve) => setTimeout(resolve, 280))
  const { keyword, role, dept } = params.query
  const filtered = allRows.filter((row) => {
    if (keyword && !String(row.name).includes(String(keyword))) return false
    if (role && row.role !== role) return false
    if (dept && row.dept !== dept) return false
    return true
  })
  const start = (params.page - 1) * params.pageSize
  return { data: filtered.slice(start, start + params.pageSize), total: filtered.length }
}
</script>

<template>
  <xf-pro-table title="团队成员" :fields="fields" :columns="columns" :request="request" :default-page-size="8" />
</template>
