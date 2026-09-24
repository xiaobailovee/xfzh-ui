<script setup lang="ts">
import { ref } from 'vue'
import { XfCheckboxGroup, XfSpace } from 'xfzh-ui-vue'
const picked = ref(['read'])
const options = [
  { label: '阅读', value: 'read' },
  { label: '评论', value: 'comment' },
  { label: '管理', value: 'admin', disabled: true },
]
</script>
<template>
  <xf-space direction="vertical">
    <xf-checkbox-group v-model="picked" :options="options" />
    <xf-checkbox-group v-model="picked" :options="options" option-type="button" />
  </xf-space>
</template>
