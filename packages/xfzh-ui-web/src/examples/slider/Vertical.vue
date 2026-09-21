<script setup lang="ts">
import { ref } from 'vue'
import { XfSlider, XfSpace } from 'xfzh-ui-vue'

const value = ref(48)
</script>

<template>
  <xf-space :size="32">
    <xf-slider v-model="value" vertical :height="180" />
    <span class="doc-demo-field">{{ value }}</span>
  </xf-space>
</template>
