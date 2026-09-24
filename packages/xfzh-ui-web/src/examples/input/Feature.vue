<script setup lang="ts">
import { ref } from 'vue'
import { XfInput, XfSpace } from 'xfzh-ui-vue'
const name = ref('可清空')
const password = ref('secret')
const brief = ref('不超过二十字')
</script>
<template>
  <xf-space direction="vertical">
    <xf-input v-model="name" clearable />
    <xf-input v-model="password" type="password" />
    <xf-input v-model="brief" :maxlength="20" show-word-limit />
  </xf-space>
</template>
