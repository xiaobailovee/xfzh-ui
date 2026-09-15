<script setup lang="ts">
import {
  XfTable,
  XfThemeToggle,
  XF_THEME_TRANSITION_META,
  type XfTableColumn,
  type XfTableRow,
  type XfThemeTransition,
} from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'label', title: '效果名字', width: 128, align: 'left', headerAlign: 'left' },
  { key: 'mode', title: '参数', width: 176, align: 'left', headerAlign: 'left' },
  { key: 'desc', title: '效果说明', align: 'left', headerAlign: 'left' },
  { key: 'play', title: '效果展示', width: 108 },
]

const data = XF_THEME_TRANSITION_META.map((item) => ({ ...item }))

function modeOf(row: XfTableRow) {
  return row.mode as XfThemeTransition
}
</script>

<template>
  <xf-table :columns="columns" :data="data" row-key="mode" :toolbar="false">
    <template #mode="{ row }">
      <code>{{ row.mode }}</code>
    </template>
    <template #play="{ row }">
      <xf-theme-toggle :transition="modeOf(row)" />
    </template>
  </xf-table>
</template>
