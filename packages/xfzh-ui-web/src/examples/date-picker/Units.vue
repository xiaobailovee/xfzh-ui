<script setup lang="ts">
import { ref } from 'vue'
import { XfDatePicker, XfSpace } from 'xfzh-ui-vue'

const week = ref('')
const month = ref('')
const quarter = ref('')
const year = ref('')
</script>

<template>
  <xf-space direction="vertical">
    <xf-space wrap>
    <xf-date-picker v-model="week" type="week" value-format="YYYY-ww周" />
    <xf-date-picker v-model="month" type="month" value-format="YYYY-MM" />
    <xf-date-picker v-model="quarter" type="quarter" value-format="YYYY-[Q]Q" />
    <xf-date-picker v-model="year" type="year" value-format="YYYY" />
    </xf-space>
    <span>{{ [week, month, quarter, year].filter(Boolean).join('，') || '未选择' }}</span>
  </xf-space>
</template>
