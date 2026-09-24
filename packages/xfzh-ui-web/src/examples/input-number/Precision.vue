<script setup lang="ts">
import { ref } from 'vue'
import { XfInputNumber, XfSpace } from 'xfzh-ui-vue'
const loose = ref(1.5)
const strict = ref(0)
</script>
<template>
  <xf-space direction="vertical">
    <xf-input-number v-model="loose" :step="0.5" :precision="1" :min="0" :max="10" />
    <xf-input-number v-model="strict" :step="2" step-strictly :min="0" :max="10" />
  </xf-space>
</template>
