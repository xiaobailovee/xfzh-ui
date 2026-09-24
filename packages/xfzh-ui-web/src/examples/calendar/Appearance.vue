<script setup lang="ts">
import { ref } from 'vue'
import { XfCalendar, XfSpace } from 'xfzh-ui-vue'

const sunday = ref('')
const monday = ref('')
</script>

<template>
  <xf-space direction="vertical" :size="24" style="width: 100%">
    <xf-space direction="vertical" style="width: 100%">
      <span>一周从周日开始。周日为标记色，并单独指定底色、悬停色和日期文字色</span>
      <xf-calendar
        v-model="sunday"
        value-format="YYYY-MM-DD"
        :first-day-of-week="0"
        sunday-color="#c25b56"
        text-color="#2a2e30"
        background="#f8f7f4"
        hover-background="#ebf4f5"
      />
    </xf-space>
    <xf-space direction="vertical" style="width: 100%">
      <span>一周从周一开始，周日为强调色</span>
      <xf-calendar v-model="monday" value-format="YYYY-MM-DD" sunday-color="#c4976a" />
    </xf-space>
  </xf-space>
</template>
