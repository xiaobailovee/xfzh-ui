<script setup lang="ts">
import { ref } from 'vue'
import { XfSlider, XfThemeToggle } from 'xfzh-ui-vue'

const duration = ref(2000)
</script>

<template>
  <div class="doc-demo-play">
    <xf-theme-toggle :duration="duration" />
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">时长 {{ duration }} ms</span>
      <xf-slider v-model="duration" :min="200" :max="4000" :step="100" />
    </div>
  </div>
</template>
