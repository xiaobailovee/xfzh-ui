<script setup lang="ts">
import { ref } from 'vue'
import { XfDatePicker, XfSpace } from 'xfzh-ui-vue'

const day = ref('')
</script>

<template>
  <xf-space direction="vertical">
    <xf-date-picker v-model="day" value-format="YYYY-MM-DD" />
    <span>{{ day || '未选择' }}</span>
  </xf-space>
</template>
