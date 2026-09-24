<script setup lang="ts">
import { ref } from 'vue'
import { XfSpace, XfTimePicker } from 'xfzh-ui-vue'

const time = ref('')
</script>

<template>
  <xf-space direction="vertical">
    <xf-time-picker v-model="time" value-format="HH:mm:ss" :hour-step="2" :minute-step="15" :second-step="10" />
    <span>{{ time || '未选择' }}</span>
  </xf-space>
</template>
