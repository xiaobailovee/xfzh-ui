<script setup lang="ts">
import { ref } from 'vue'
import { XfSelect } from 'xfzh-ui-vue'
const value = ref('blue')
const options = [
  { label: '溪蓝', value: 'blue' },
  { label: '松绿', value: 'green' },
  { label: '赭石', value: 'clay', disabled: true },
]
</script>
<template><xf-select v-model="value" :options="options" /></template>
