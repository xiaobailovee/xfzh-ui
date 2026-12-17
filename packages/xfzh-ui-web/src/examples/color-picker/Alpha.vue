<script setup lang="ts">
import { ref } from 'vue'
import { XfColorPicker, XfSpace } from '@xfzh/ui'

const color = ref('#2e8ba880')
const presets = ['#2e8ba8', '#488b67', '#d89b48', '#cb5753', '#2a2e30', '#ffffff']
</script>

<template>
  <xf-space>
    <xf-color-picker v-model="color" :presets="presets" show-alpha />
    <xf-color-picker model-value="#488b67" disabled />
  </xf-space>
</template>
