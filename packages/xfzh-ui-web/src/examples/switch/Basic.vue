<script setup lang="ts">
import { ref } from 'vue'
import { XfSpace, XfSwitch } from '@xfzh/ui'

const on = ref(true)
</script>

<template>
  <xf-space align="center">
    <xf-switch v-model="on" />
    <span>{{ on ? '开' : '关' }}</span>
  </xf-space>
</template>
