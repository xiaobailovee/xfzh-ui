<script setup lang="ts">
import { ref } from 'vue'
import { XfDatePicker, XfSpace } from 'xfzh-ui-vue'

const days = ref<string[]>([])
const months = ref<string[]>([])
const years = ref<string[]>([])
</script>

<template>
  <xf-space direction="vertical">
    <xf-date-picker v-model="days" type="daterange" value-format="YYYY-MM-DD" />
    <xf-date-picker v-model="months" type="monthrange" value-format="YYYY-MM" />
    <xf-date-picker v-model="years" type="yearrange" value-format="YYYY" />
    <span>{{ days.length ? days.join(' 至 ') : '未选择日期范围' }}</span>
  </xf-space>
</template>
