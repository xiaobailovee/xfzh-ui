<script setup lang="ts">
import { ref } from 'vue'
import { XfSlider } from 'xfzh-ui-vue'

const value = ref(36)
</script>

<template>
  <div class="doc-demo-play">
    <xf-slider v-model="value" />
    <span class="doc-demo-field">当前值 {{ value }}</span>
  </div>
</template>
