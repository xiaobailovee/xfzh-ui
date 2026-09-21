<script setup lang="ts">
import { ref } from 'vue'
import { XfSlider } from 'xfzh-ui-vue'

const value = ref(40)
</script>

<template>
  <xf-slider v-model="value" disabled />
</template>
