<script setup lang="ts">
import { ref } from 'vue'
import { XfSlider } from 'xfzh-ui-vue'

const value = ref(40)
const marks = {
  0: '0°',
  25: '25°',
  50: '50°',
  75: '75°',
  100: '100°',
}
</script>

<template>
  <xf-slider v-model="value" :marks="marks" />
</template>
