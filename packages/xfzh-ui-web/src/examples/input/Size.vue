<script setup lang="ts">
import { ref } from 'vue'
import { XfInput, XfSpace } from 'xfzh-ui-vue'
const value = ref('尺寸')
</script>
<template>
  <xf-space direction="vertical">
    <xf-input v-model="value" size="sm" />
    <xf-input v-model="value" />
    <xf-input v-model="value" size="lg" />
    <xf-input model-value="禁用" disabled />
    <xf-input model-value="只读" readonly />
  </xf-space>
</template>
