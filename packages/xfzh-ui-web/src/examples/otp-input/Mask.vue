<script setup lang="ts">
import { ref } from 'vue'
import { XfOtpInput } from 'xfzh-ui-vue'

const value = ref('246810')
</script>

<template>
  <xf-otp-input v-model="value" mask />
</template>
