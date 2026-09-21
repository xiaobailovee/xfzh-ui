<script setup lang="ts">
import { ref } from 'vue'
import { XfSlider } from 'xfzh-ui-vue'

const value = ref<[number, number]>([20, 60])
</script>

<template>
  <div class="doc-demo-play">
    <xf-slider v-model="value" range />
    <span class="doc-demo-field">{{ value[0] }} – {{ value[1] }}</span>
  </div>
</template>
