<script setup lang="ts">
import { ref } from 'vue'
import { XfSwitch, XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名' },
  { key: 'dept', title: '部门' },
  { key: 'role', title: '岗位' },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', dept: '设计', role: '视觉设计' },
  { id: 2, name: '林舟', dept: '研发', role: '前端工程师' },
  { id: 3, name: '苏晚', dept: '研发', role: '后端工程师' },
]

const toolbar = ref(true)
const showRefresh = ref(true)
const showFullscreen = ref(true)
const showColumnSetting = ref(true)
const showHeader = ref(true)
</script>

<template>
  <div class="doc-demo-play">
    <xf-table
      title="员工列表"
      :columns="columns"
      :data="data"
      :toolbar="toolbar"
      :show-refresh="showRefresh"
      :show-fullscreen="showFullscreen"
      :show-column-setting="showColumnSetting"
      :show-header="showHeader"
    />
    <div class="doc-demo-toolbar">
      <label class="doc-demo-field">
        <span>工具栏</span>
        <xf-switch v-model="toolbar" />
      </label>
      <label class="doc-demo-field">
        <span>刷新</span>
        <xf-switch v-model="showRefresh" />
      </label>
      <label class="doc-demo-field">
        <span>全屏</span>
        <xf-switch v-model="showFullscreen" />
      </label>
      <label class="doc-demo-field">
        <span>列设置</span>
        <xf-switch v-model="showColumnSetting" />
      </label>
      <label class="doc-demo-field">
        <span>表头</span>
        <xf-switch v-model="showHeader" />
      </label>
    </div>
  </div>
</template>
