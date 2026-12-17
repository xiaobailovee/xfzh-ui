<script setup lang="ts">
import { XfButton, XfPageHeader } from '@xfzh/ui'
</script>

<template>
  <xf-page-header
    title="服务管理"
    subtitle="查看当前主机上的服务状态，并在需要时重启或停止服务。"
    :breadcrumbs="[{ label: '首页', to: '#' }, { label: '运维', to: '#' }, { label: '服务管理' }]"
    tag="8 个服务"
    tag-type="success"
    icon="server"
  >
    <template #extra>
      <xf-button size="sm">导出</xf-button>
      <xf-button size="sm" type="primary">刷新</xf-button>
    </template>
  </xf-page-header>
</template>
