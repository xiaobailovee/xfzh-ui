<script setup lang="ts">
import { ref } from 'vue'
import { XfRadioGroup, XfSpace } from 'xfzh-ui-vue'
const value = ref('md')
const options = [
  { label: '小', value: 'sm' },
  { label: '中', value: 'md' },
  { label: '大', value: 'lg' },
]
</script>
<template>
  <xf-space direction="vertical">
    <xf-radio-group v-model="value" :options="options" option-type="button" />
    <xf-radio-group v-model="value" :options="options" option-type="button" size="lg" />
  </xf-space>
</template>
