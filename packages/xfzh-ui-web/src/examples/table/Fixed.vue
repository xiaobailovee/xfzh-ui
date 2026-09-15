<script setup lang="ts">
import { XfTable, type XfTableAction, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名', width: 88, fixed: 'left' },
  { key: 'jobNo', title: '工号', width: 108 },
  { key: 'dept', title: '部门', width: 88 },
  { key: 'role', title: '岗位', width: 120 },
  { key: 'city', title: '城市', width: 100 },
  { key: 'address', title: '地址', width: 280, ellipsis: true, showOverflowTooltip: true, align: 'left', headerAlign: 'left' },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', jobNo: 'XF-1001', dept: '设计', role: '视觉设计', city: '杭州', address: '杭州市西湖区西溪路 100 号' },
  { id: 2, name: '林舟', jobNo: 'XF-1002', dept: '研发', role: '前端工程师', city: '杭州', address: '杭州市余杭区文一西路 969 号' },
  { id: 3, name: '苏晚', jobNo: 'XF-1003', dept: '研发', role: '后端工程师', city: '上海', address: '上海市徐汇区漕溪北路 18 号' },
  { id: 4, name: '周衡', jobNo: 'XF-1004', dept: '产品', role: '产品经理', city: '深圳', address: '深圳市南山区科技园南路 8 号' },
  { id: 5, name: '韩予', jobNo: 'XF-1005', dept: '研发', role: '测试工程师', city: '杭州', address: '杭州市滨江区网商路 699 号' },
  { id: 6, name: '沈酌', jobNo: 'XF-1006', dept: '设计', role: '交互设计', city: '北京', address: '北京市海淀区中关村大街 1 号' },
]

const actions: XfTableAction[] = [
  { icon: 'Edit', label: '编辑' },
  { icon: 'Trash', label: '删除', type: 'danger' },
]
</script>

<template>
  <xf-table :columns="columns" :data="data" :actions="actions" :toolbar="false" :height="260" action-fixed />
</template>
