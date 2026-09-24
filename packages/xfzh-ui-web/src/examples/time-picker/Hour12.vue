<script setup lang="ts">
import { ref } from 'vue'
import { XfSpace, XfTimePicker } from 'xfzh-ui-vue'

const time = ref('')
</script>

<template>
  <xf-space direction="vertical">
    <xf-time-picker v-model="time" use12-hours value-format="hh:mm:ss A" />
    <span>{{ time || '未选择' }}</span>
  </xf-space>
</template>
