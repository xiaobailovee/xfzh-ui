<script setup lang="ts">
import { XfBreadcrumb } from 'xfzh-ui-vue'

const items = [
  { key: 'home', label: '首页', icon: 'home', href: '#/' },
  { key: 'notes', label: '札记', icon: 'book', href: '#/notes' },
  { key: 'draft', label: '草稿', icon: 'bookmark' },
]
</script>

<template>
  <xf-breadcrumb :items="items" />
</template>
