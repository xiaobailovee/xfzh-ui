<script setup lang="ts">
import { ref } from 'vue'
import { XfColorPicker, XfSpace } from 'xfzh-ui-vue'
const color = ref('#2e8ba880')
</script>
<template>
  <xf-space>
    <xf-color-picker v-model="color" show-alpha />
    <xf-color-picker model-value="#488b67" disabled />
  </xf-space>
</template>
