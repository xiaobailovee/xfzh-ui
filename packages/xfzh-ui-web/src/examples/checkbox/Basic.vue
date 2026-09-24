<script setup lang="ts">
import { ref } from 'vue'
import { XfCheckbox, XfSpace } from 'xfzh-ui-vue'
const agree = ref(true)
</script>
<template>
  <xf-space>
    <xf-checkbox v-model="agree">同意记录本次选择</xf-checkbox>
    <xf-checkbox :model-value="false" disabled>不可选</xf-checkbox>
  </xf-space>
</template>
