<script setup lang="ts">
import { XfBreadcrumb } from 'xfzh-ui-vue'

const items = [
  { key: 'home', label: '首页' },
  { key: 'notes', label: '札记' },
  { key: 'draft', label: '草稿' },
]
</script>

<template>
  <xf-breadcrumb :items="items" separator-icon="chevron-right" />
</template>
