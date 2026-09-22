<script setup lang="ts">
import { XfBreadcrumb, XfSpace } from 'xfzh-ui-vue'

const items = [
  { key: 'home', label: '首页', icon: 'home' },
  { key: 'notes', label: '札记' },
  { key: 'draft', label: '草稿' },
]
</script>

<template>
  <xf-space direction="vertical" :size="12">
    <xf-breadcrumb size="sm" :items="items" />
    <xf-breadcrumb size="md" :items="items" />
    <xf-breadcrumb size="lg" :items="items" />
  </xf-space>
</template>
