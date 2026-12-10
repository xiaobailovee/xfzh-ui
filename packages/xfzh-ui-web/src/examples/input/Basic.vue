<script setup lang="ts">
import { ref } from 'vue'
import { XfInput } from '@xfzh/ui'
const value = ref('溪浮札痕')
</script>
<template><xf-input v-model="value" /></template>
