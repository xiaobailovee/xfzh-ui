<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfSpace, XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名' },
  { key: 'dept', title: '部门' },
  { key: 'role', title: '岗位' },
  { key: 'joined', title: '入职日期' },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', dept: '设计', role: '视觉设计', joined: '2023-04-12' },
  { id: 2, name: '林舟', dept: '研发', role: '前端工程师', joined: '2022-11-03' },
  { id: 3, name: '苏晚', dept: '研发', role: '后端工程师', joined: '2024-01-20' },
  { id: 4, name: '周衡', dept: '产品', role: '产品经理', joined: '2021-08-16' },
]

const stripe = ref(true)
const borderHorizontal = ref(true)
const borderVertical = ref(true)
</script>

<template>
  <xf-space direction="vertical" style="width: 100%" :size="12">
    <xf-space>
      <xf-button size="sm" :type="stripe ? 'primary' : 'default'" @click="stripe = !stripe">斑马纹</xf-button>
      <xf-button size="sm" :type="borderHorizontal ? 'primary' : 'default'" @click="borderHorizontal = !borderHorizontal">横向线条</xf-button>
      <xf-button size="sm" :type="borderVertical ? 'primary' : 'default'" @click="borderVertical = !borderVertical">纵向线条</xf-button>
    </xf-space>
    <xf-table
      :columns="columns"
      :data="data"
      :toolbar="false"
      :stripe="stripe"
      :border-horizontal="borderHorizontal"
      :border-vertical="borderVertical"
    />
  </xf-space>
</template>
