<script setup lang="ts">
import { ref } from 'vue'
import { XfCalendar, XfSpace } from 'xfzh-ui-vue'

const day = ref('2026-09-24')
</script>

<template>
  <xf-space direction="vertical">
    <xf-calendar v-model="day" :fullscreen="false" value-format="YYYY-MM-DD" />
    <span>{{ day }}</span>
  </xf-space>
</template>
