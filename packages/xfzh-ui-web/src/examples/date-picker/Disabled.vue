<script setup lang="ts">
import { ref } from 'vue'
import { XfDatePicker, XfSpace } from 'xfzh-ui-vue'

const day = ref('')

function disabledDate(date: Date) {
  const weekday = date.getDay()
  return weekday === 0 || weekday === 6
}
</script>

<template>
  <xf-space direction="vertical">
    <xf-date-picker v-model="day" value-format="YYYY-MM-DD" :disabled-date="disabledDate" />
    <span>周末不可选{{ day ? `，已选 ${day}` : '' }}</span>
  </xf-space>
</template>
