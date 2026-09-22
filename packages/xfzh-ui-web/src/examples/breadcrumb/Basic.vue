<script setup lang="ts">
import { XfBreadcrumb } from 'xfzh-ui-vue'

const items = [
  { key: 'home', label: '首页', href: '#/' },
  { key: 'notes', label: '札记', href: '#/notes' },
  { key: 'draft', label: '草稿' },
]
</script>

<template>
  <xf-breadcrumb :items="items" />
</template>
