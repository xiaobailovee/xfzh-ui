<script setup lang="ts">
import { ref } from 'vue'
import { XfOtpInput, XfSlider } from 'xfzh-ui-vue'

const length = ref(6)
const value = ref('')
</script>

<template>
  <div class="doc-demo-play">
    <xf-otp-input v-model="value" :length="length" />
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">位数 {{ length }}</span>
      <xf-slider v-model="length" :min="4" :max="8" />
    </div>
  </div>
</template>
