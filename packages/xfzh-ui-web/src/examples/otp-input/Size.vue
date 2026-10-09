<script setup lang="ts">
import { XfOtpInput } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-otp-input model-value="123456" size="sm" />
    <xf-otp-input model-value="123456" size="md" />
    <xf-otp-input model-value="123456" size="lg" />
  </xf-space>
</template>
