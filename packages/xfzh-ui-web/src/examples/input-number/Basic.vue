<script setup lang="ts">
import { ref } from 'vue'
import { XfInputNumber } from 'xfzh-ui-vue'
const value = ref(2)
</script>
<template><xf-input-number v-model="value" /></template>
