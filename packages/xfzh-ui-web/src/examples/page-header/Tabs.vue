<script setup lang="ts">
import { ref } from 'vue'
import { XfPageHeader, XfTabs, XfTabPane } from '@xfzh/ui'

const active = ref('overview')
</script>

<template>
  <xf-page-header title="商品管理" back :breadcrumbs="[{ label: '工作台', to: '#' }, { label: '商品管理' }]" size="sm">
    <template #tabs>
      <xf-tabs v-model="active" type="line">
        <xf-tab-pane name="overview" label="商品列表" />
        <xf-tab-pane name="history" label="操作记录" />
      </xf-tabs>
    </template>
  </xf-page-header>
</template>
