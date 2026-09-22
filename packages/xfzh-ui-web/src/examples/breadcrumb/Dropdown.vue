<script setup lang="ts">
import { XfBreadcrumb } from 'xfzh-ui-vue'

const items = [
  { key: 'home', label: '首页', href: '#/' },
  {
    key: 'notes',
    label: '札记',
    href: '#/notes',
    children: [
      { key: 'all', label: '全部', href: '#/notes' },
      { key: 'draft', label: '草稿', href: '#/notes/draft' },
      { key: 'archive', label: '归档', href: '#/notes/archive' },
    ],
  },
  { key: 'current', label: '青墨' },
]
</script>

<template>
  <xf-breadcrumb :items="items" />
</template>
