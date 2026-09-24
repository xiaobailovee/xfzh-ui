<script setup lang="ts">
import { ref } from 'vue'
import { XfSlider, XfSpace, XfTextarea } from 'xfzh-ui-vue'
const value = ref('第一行')
const rows = ref(3)
</script>
<template>
  <xf-space direction="vertical" style="width: 360px">
    <xf-textarea v-model="value" :autosize="{ minRows: rows, maxRows: 8 }" />
    <span>最少 {{ rows }} 行</span>
    <xf-slider v-model="rows" :min="2" :max="6" />
  </xf-space>
</template>
