<script setup lang="ts">
import { XfStep, XfSteps } from 'xfzh-ui-vue'
</script>

<template>
  <xf-steps :current="1" status="error">
    <xf-step title="上传文件" />
    <xf-step title="校验格式" description="文件大小超出限制" />
    <xf-step title="完成" />
  </xf-steps>
</template>
