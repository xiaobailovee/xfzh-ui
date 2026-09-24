<script setup lang="ts">
import { ref } from 'vue'
import { XfColorPicker } from 'xfzh-ui-vue'
const color = ref('#2e8ba8')
</script>
<template><xf-color-picker v-model="color" /></template>
