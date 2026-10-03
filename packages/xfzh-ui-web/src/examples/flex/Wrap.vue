<script setup lang="ts">
import { XfButton, XfFlex } from 'xfzh-ui-vue'
</script>

<template>
  <xf-flex wrap :gap="8" style="max-width: 280px">
    <xf-button v-for="item in 8" :key="item" size="sm">项目 {{ item }}</xf-button>
  </xf-flex>
</template>
