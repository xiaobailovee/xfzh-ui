<script setup lang="ts">
import { ref } from 'vue'
import { XfMenu } from 'xfzh-ui-vue'
import type { XfMenuItemData } from 'xfzh-ui-vue'

const items: XfMenuItemData[] = [
  {
    key: 'notes',
    label: '札记',
    icon: 'book',
    children: [
      { key: 'notes-all', label: '全部' },
      { key: 'notes-draft', label: '草稿' },
    ],
  },
  {
    key: 'library',
    label: '文库',
    icon: 'folder',
    children: [
      { key: 'library-ink', label: '青墨' },
      { key: 'library-paper', label: '宣纸' },
    ],
  },
]

const selectedKeys = ref(['notes-all'])
const openKeys = ref(['notes'])
</script>

<template>
  <div class="doc-menu-inline">
    <xf-menu
      v-model:selected-keys="selectedKeys"
      v-model:open-keys="openKeys"
      accordion
      :items="items"
    />
  </div>
</template>
