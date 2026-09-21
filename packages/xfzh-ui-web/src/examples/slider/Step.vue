<script setup lang="ts">
import { ref } from 'vue'
import { XfSlider, XfSpace } from 'xfzh-ui-vue'

const value = ref(30)
const withStops = ref(40)
</script>

<template>
  <xf-space direction="vertical" :size="20" style="width: min(420px, 100%)">
    <xf-slider v-model="value" :step="10" />
    <xf-slider v-model="withStops" :step="10" show-stops />
  </xf-space>
</template>
