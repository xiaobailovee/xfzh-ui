<script setup lang="ts">
import { ref } from 'vue'
import { XfMenu, XfNavbar } from 'xfzh-ui-vue'
import type { XfMenuItemData } from 'xfzh-ui-vue'

const items: XfMenuItemData[] = [
  { key: 'home', label: '首页' },
  {
    key: 'notes',
    label: '札记',
    children: [
      { key: 'notes-all', label: '全部' },
      { key: 'notes-draft', label: '草稿' },
    ],
  },
  { key: 'library', label: '文库' },
  { key: 'settings', label: '设置' },
]

const selectedKeys = ref(['home'])
</script>

<template>
  <xf-navbar>
    <template #brand>溪浮札痕</template>
    <xf-menu v-model:selected-keys="selectedKeys" mode="horizontal" :items="items" />
    <template #extra>XF</template>
  </xf-navbar>
</template>
