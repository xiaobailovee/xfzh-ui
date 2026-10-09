<script setup lang="ts">
import { ref } from 'vue'
import { XfInputTag } from 'xfzh-ui-vue'

const value = ref(['前端'])
</script>

<template>
  <xf-input-tag v-model="value" delimiter="," placeholder="可用逗号一次添加多个" />
</template>
