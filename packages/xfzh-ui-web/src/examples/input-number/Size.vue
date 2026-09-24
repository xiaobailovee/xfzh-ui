<script setup lang="ts">
import { ref } from 'vue'
import { XfInputNumber, XfSpace } from 'xfzh-ui-vue'
const value = ref(3)
</script>
<template>
  <xf-space>
    <xf-input-number v-model="value" size="sm" />
    <xf-input-number v-model="value" />
    <xf-input-number v-model="value" size="lg" />
    <xf-input-number :model-value="1" disabled />
  </xf-space>
</template>
