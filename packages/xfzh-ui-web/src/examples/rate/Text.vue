<script setup lang="ts">
import { ref } from 'vue'
import { XfRate } from 'xfzh-ui-vue'
const value = ref(4)
</script>
<template><xf-rate v-model="value" show-text color="#2e8ba8" /></template>
