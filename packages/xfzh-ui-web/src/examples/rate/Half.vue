<script setup lang="ts">
import { ref } from 'vue'
import { XfRate, XfSlider, XfSpace } from 'xfzh-ui-vue'
const value = ref(2.5)
const count = ref(5)
</script>
<template>
  <xf-space direction="vertical" style="width: 280px">
    <xf-rate v-model="value" allow-half :count="count" />
    <span>{{ count }} 颗星</span>
    <xf-slider v-model="count" :min="3" :max="8" />
  </xf-space>
</template>
