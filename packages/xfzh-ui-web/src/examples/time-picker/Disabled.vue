<script setup lang="ts">
import { ref } from 'vue'
import { XfSpace, XfTimePicker } from 'xfzh-ui-vue'

const time = ref('')

function disabledHours() {
  return [0, 1, 2, 3, 4, 5]
}

function disabledMinutes(hour: number) {
  return hour === 12 ? [0, 30] : []
}
</script>

<template>
  <xf-space direction="vertical">
    <xf-time-picker v-model="time" value-format="HH:mm:ss" hide-disabled :disabled-hours="disabledHours" :disabled-minutes="disabledMinutes" />
    <span>凌晨不可选{{ time ? `，已选 ${time}` : '' }}</span>
  </xf-space>
</template>
