<script setup lang="ts">
import { ref } from 'vue'
import { XfSlider, XfSpace } from 'xfzh-ui-vue'

const formatted = ref(48)
const hidden = ref(36)

function format(value: number) {
  return `${value}%`
}
</script>

<template>
  <xf-space direction="vertical" :size="20" style="width: min(420px, 100%)">
    <xf-slider v-model="formatted" :format-tooltip="format" />
    <xf-slider v-model="hidden" :show-tooltip="false" />
  </xf-space>
</template>
