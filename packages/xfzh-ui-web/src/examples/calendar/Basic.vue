<script setup lang="ts">
import { ref } from 'vue'
import { XfCalendar, XfSpace } from '@xfzh/ui'

const day = ref('')
</script>

<template>
  <xf-space direction="vertical" style="width: 100%">
    <xf-calendar v-model="day" value-format="YYYY-MM-DD" />
    <span>{{ day || '未选择' }}</span>
  </xf-space>
</template>
