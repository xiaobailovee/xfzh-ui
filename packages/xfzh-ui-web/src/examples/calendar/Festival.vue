<script setup lang="ts">
import { ref } from 'vue'
import { XfCalendar, XfSpace } from '@xfzh/ui'

const day = ref('2026-09-01')
const terms = ref('2026-09-01')
</script>

<template>
  <xf-space direction="vertical" :size="24" style="width: 100%" class="calendar-demo">
    <xf-space direction="vertical" style="width: 100%">
      <span>节气、传统节日、法定节日与纪念日，9 月 24 日另标一天</span>
      <xf-calendar v-model="day" festivals value-format="YYYY-MM-DD" :extra-festivals="[{ name: '发布', date: '09-24' }]" />
      <span>{{ day }}</span>
    </xf-space>
    <xf-space direction="vertical" style="width: 100%">
      <span>只保留二十四节气</span>
      <xf-calendar v-model="terms" :festivals="['solar-term']" value-format="YYYY-MM-DD" />
      <span>{{ terms }}</span>
    </xf-space>
  </xf-space>
</template>

<style scoped>
.calendar-demo {
  width: 100%;
  max-width: 420px;
}
</style>
