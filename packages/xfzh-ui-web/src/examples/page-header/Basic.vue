<script setup lang="ts">
import { XfButton, XfPageHeader } from '@xfzh/ui'
</script>

<template>
  <xf-page-header
    title="项目管理"
    subtitle="查看并管理当前项目的成员与任务进度。"
    :breadcrumbs="[{ label: '首页', to: '#' }, { label: '工作台', to: '#' }, { label: '项目管理' }]"
    tag="8 个项目"
    tag-type="success"
    icon="folder"
  >
    <template #extra>
      <xf-button size="sm">导出</xf-button>
      <xf-button size="sm" type="primary">刷新</xf-button>
    </template>
  </xf-page-header>
</template>
