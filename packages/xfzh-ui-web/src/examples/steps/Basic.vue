<script setup lang="ts">
import { XfStep, XfSteps } from 'xfzh-ui-vue'
</script>

<template>
  <xf-steps :current="1">
    <xf-step title="填写资料" description="完善基本信息" />
    <xf-step title="确认内容" description="核对并提交" />
    <xf-step title="完成" description="等待审核结果" />
  </xf-steps>
</template>
