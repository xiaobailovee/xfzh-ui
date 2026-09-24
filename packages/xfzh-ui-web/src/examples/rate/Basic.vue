<script setup lang="ts">
import { ref } from 'vue'
import { XfRate, XfSpace } from 'xfzh-ui-vue'
const value = ref(3)
</script>
<template>
  <xf-space align="center">
    <xf-rate v-model="value" />
    <span>{{ value }} 分</span>
    <xf-rate :model-value="4" disabled />
  </xf-space>
</template>
