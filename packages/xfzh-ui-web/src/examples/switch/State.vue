<script setup lang="ts">
import { ref } from 'vue'
import { XfSpace, XfSwitch } from 'xfzh-ui-vue'

const off = ref(false)
const on = ref(true)
const loading = ref(true)
</script>

<template>
  <xf-space align="center" wrap>
    <xf-switch v-model="off" disabled />
    <xf-switch v-model="on" disabled />
    <xf-switch v-model="loading" loading />
  </xf-space>
</template>
