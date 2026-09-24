<script setup lang="ts">
import { ref } from 'vue'
import { XfAutoComplete, XfSpace } from 'xfzh-ui-vue'
const value = ref('')
</script>
<template>
  <xf-space direction="vertical">
    <xf-auto-complete v-model="value" clearable :options="['溪浮札痕', '溪蓝', '札记']" placeholder="输入溪" />
    <xf-auto-complete model-value="溪蓝" disabled :options="['溪蓝']" />
  </xf-space>
</template>
