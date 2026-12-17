<script setup lang="ts">
import { ref } from 'vue'
import { XfRate } from '@xfzh/ui'

const value = ref(4)
const texts = ['很差', '较差', '一般', '满意', '惊喜']
</script>

<template>
  <xf-rate v-model="value" show-text :texts="texts" color="#2e8ba8" />
</template>
