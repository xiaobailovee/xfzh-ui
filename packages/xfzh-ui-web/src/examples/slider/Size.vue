<script setup lang="ts">
import { ref } from 'vue'
import { XfSlider, XfSpace } from 'xfzh-ui-vue'

const sm = ref(20)
const md = ref(40)
const lg = ref(60)
</script>

<template>
  <xf-space direction="vertical" :size="16" style="width: min(420px, 100%)">
    <xf-slider v-model="sm" size="sm" />
    <xf-slider v-model="md" size="md" />
    <xf-slider v-model="lg" size="lg" />
  </xf-space>
</template>
