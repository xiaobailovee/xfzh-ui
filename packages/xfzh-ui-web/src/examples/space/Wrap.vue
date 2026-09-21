<script setup lang="ts">
import { XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <div style="width: 240px">
    <xf-space wrap>
      <xf-button v-for="n in 6" :key="n">按钮 {{ n }}</xf-button>
    </xf-space>
  </div>
</template>
