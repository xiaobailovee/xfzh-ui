<script setup lang="ts">
import { ref } from 'vue'
import { XfSpace, XfTextarea } from 'xfzh-ui-vue'
const value = ref('')
</script>
<template>
  <xf-space>
    <xf-textarea v-model="value" show-word-limit :maxlength="40" resize="none" />
    <xf-textarea model-value="不可编辑" disabled />
  </xf-space>
</template>
