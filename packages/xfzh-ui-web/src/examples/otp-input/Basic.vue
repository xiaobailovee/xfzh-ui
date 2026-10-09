<script setup lang="ts">
import { ref } from 'vue'
import { XfOtpInput } from 'xfzh-ui-vue'

const value = ref('')
</script>

<template>
  <xf-space direction="vertical" :size="12">
    <xf-otp-input v-model="value" />
    <span class="doc-muted">当前：{{ value || '未输入' }}</span>
  </xf-space>
</template>
