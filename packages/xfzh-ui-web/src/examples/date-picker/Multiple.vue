<script setup lang="ts">
import { ref } from 'vue'
import { XfDatePicker, XfSpace } from 'xfzh-ui-vue'

const days = ref<string[]>([])
const months = ref<string[]>([])
</script>

<template>
  <xf-space direction="vertical">
    <xf-date-picker v-model="days" type="dates" value-format="YYYY-MM-DD" placeholder="选择多个日期" />
    <xf-date-picker v-model="months" type="months" placeholder="选择多个月份" />
    <span>{{ days.length ? days.join('、') : '未选择' }}</span>
  </xf-space>
</template>
