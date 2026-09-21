<script setup lang="ts">
import { ref } from 'vue'
import { XfSpace, XfSwitch } from 'xfzh-ui-vue'

const sm = ref(true)
const md = ref(true)
const lg = ref(true)
</script>

<template>
  <xf-space align="center" wrap>
    <xf-switch v-model="sm" size="sm" />
    <xf-switch v-model="md" size="md" />
    <xf-switch v-model="lg" size="lg" />
  </xf-space>
</template>
