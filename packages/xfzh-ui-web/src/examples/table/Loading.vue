<script setup lang="ts">
import { computed, ref } from 'vue'
import { XfSwitch, XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名' },
  { key: 'dept', title: '部门' },
  { key: 'role', title: '岗位' },
]

const source: XfTableRow[] = [
  { id: 1, name: '陈溪', dept: '设计', role: '视觉设计' },
  { id: 2, name: '林舟', dept: '研发', role: '前端工程师' },
  { id: 3, name: '苏晚', dept: '研发', role: '后端工程师' },
]

const loading = ref(false)
const empty = ref(false)
const data = computed(() => (empty.value ? [] : source))
</script>

<template>
  <div class="doc-demo-play">
    <xf-table title="员工列表" :columns="columns" :data="data" :loading="loading" empty-text="暂无匹配数据" />
    <div class="doc-demo-toolbar">
      <label class="doc-demo-field">
        <span>加载中</span>
        <xf-switch v-model="loading" />
      </label>
      <label class="doc-demo-field">
        <span>空数据</span>
        <xf-switch v-model="empty" />
      </label>
    </div>
  </div>
</template>
