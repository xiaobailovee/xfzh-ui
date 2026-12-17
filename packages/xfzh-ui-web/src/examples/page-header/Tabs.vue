<script setup lang="ts">
import { ref } from 'vue'
import { XfPageHeader, XfTabs, XfTabPane } from '@xfzh/ui'

const active = ref('overview')
</script>

<template>
  <xf-page-header title="证书管理" back :breadcrumbs="[{ label: '运维', to: '#' }, { label: '证书管理' }]" size="sm">
    <template #tabs>
      <xf-tabs v-model="active" type="line">
        <xf-tab-pane name="overview" label="证书列表" />
        <xf-tab-pane name="history" label="续签历史" />
      </xf-tabs>
    </template>
  </xf-page-header>
</template>
