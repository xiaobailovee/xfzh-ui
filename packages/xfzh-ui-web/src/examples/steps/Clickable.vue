<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfSpace, XfStep, XfSteps } from 'xfzh-ui-vue'

const current = ref(0)
</script>

<template>
  <xf-space direction="vertical" :size="16" style="width: 100%">
    <xf-steps v-model="current">
      <xf-step title="第一步" description="点击步骤或下方按钮切换" />
      <xf-step title="第二步" />
      <xf-step title="第三步" />
    </xf-steps>
    <xf-space>
      <xf-button :disabled="current <= 0" @click="current -= 1">上一步</xf-button>
      <xf-button type="primary" :disabled="current >= 2" @click="current += 1">下一步</xf-button>
    </xf-space>
  </xf-space>
</template>
