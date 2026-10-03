<script setup lang="ts">
import { XfStep, XfSteps } from 'xfzh-ui-vue'
</script>

<template>
  <xf-steps simple :current="1">
    <xf-step title="登录" />
    <xf-step title="选择方案" />
    <xf-step title="支付" />
  </xf-steps>
</template>
