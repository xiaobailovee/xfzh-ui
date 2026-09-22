<script setup lang="ts">
import { ref } from 'vue'
import { XfMenu } from 'xfzh-ui-vue'
import type { XfMenuItemData } from 'xfzh-ui-vue'

const items: XfMenuItemData[] = [
  {
    key: 'write',
    type: 'group',
    label: '书写',
    children: [
      { key: 'notes', label: '札记', icon: 'book' },
      { key: 'draft', label: '草稿', icon: 'file' },
    ],
  },
  { key: 'd1', type: 'divider' },
  {
    key: 'system',
    type: 'group',
    label: '系统',
    children: [
      { key: 'search', label: '检索', icon: 'search' },
      { key: 'settings', label: '设置', icon: 'settings' },
    ],
  },
]

const selectedKeys = ref(['notes'])
</script>

<template>
  <div class="doc-menu-inline">
    <xf-menu v-model:selected-keys="selectedKeys" :items="items" />
  </div>
</template>
