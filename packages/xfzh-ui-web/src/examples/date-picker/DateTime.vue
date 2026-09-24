<script setup lang="ts">
import { ref } from 'vue'
import { XfDatePicker, XfSpace } from 'xfzh-ui-vue'

const at = ref('')
const span = ref<string[]>([])
</script>

<template>
  <xf-space direction="vertical">
    <xf-date-picker v-model="at" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" />
    <xf-date-picker v-model="span" type="datetimerange" value-format="YYYY-MM-DD HH:mm:ss" />
    <span>{{ at || '未选择日期时间' }}</span>
  </xf-space>
</template>
