<script setup lang="ts">
import { XfStep, XfSteps } from 'xfzh-ui-vue'
</script>

<template>
  <xf-steps direction="vertical" :current="1" style="max-width: 360px">
    <xf-step title="创建项目" description="填写名称与可见范围" />
    <xf-step title="配置主题" description="选择亮色或暗色" />
    <xf-step title="发布" description="同步到文档站" />
  </xf-steps>
</template>
