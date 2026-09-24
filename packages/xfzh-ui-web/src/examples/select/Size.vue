<script setup lang="ts">
import { ref } from 'vue'
import { XfSelect, XfSpace } from 'xfzh-ui-vue'
const value = ref('a')
const options = [{ label: '甲', value: 'a' }, { label: '乙', value: 'b' }]
</script>
<template>
  <xf-space direction="vertical">
    <xf-select v-model="value" :options="options" size="sm" />
    <xf-select v-model="value" :options="options" />
    <xf-select v-model="value" :options="options" size="lg" />
  </xf-space>
</template>
