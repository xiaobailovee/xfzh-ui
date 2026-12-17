<script setup lang="ts">
import { ref } from 'vue'
import { XfCalendar, XfSpace } from '@xfzh/ui'

const now = new Date()
const other = new Date(now.getFullYear(), now.getMonth(), now.getDate() === 1 ? 2 : 1)
const stamp = `${other.getFullYear()}-${String(other.getMonth() + 1).padStart(2, '0')}-${String(other.getDate()).padStart(2, '0')}`
const circle = ref(stamp)
const square = ref(stamp)
const custom = ref(stamp)
</script>

<template>
  <xf-space direction="vertical" :size="24" style="width: 100%" class="calendar-demo">
    <xf-space direction="vertical" style="width: 100%">
      <span>圆形。选中为实心圆，当天为描边圆</span>
      <xf-calendar v-model="circle" value-format="YYYY-MM-DD" :selected-style="{ shape: 'circle' }" :today-style="{ shape: 'circle' }" />
    </xf-space>
    <xf-space direction="vertical" style="width: 100%">
      <span>方形。当天改用强调色描边</span>
      <xf-calendar v-model="square" value-format="YYYY-MM-DD" :selected-style="{ shape: 'square' }" :today-style="{ shape: 'square', color: '#c4976a' }" />
    </xf-space>
    <xf-space direction="vertical" style="width: 100%">
      <span>自定义底色、文字色和圆角</span>
      <xf-calendar
        v-model="custom"
        value-format="YYYY-MM-DD"
        :selected-style="{ shape: 'square', color: '#2e8ba8', textColor: '#ffffff', radius: '10px' }"
        :today-style="{ color: '#c25b56', background: '#f8ebea', radius: '10px' }"
      />
    </xf-space>
  </xf-space>
</template>

<style scoped>
.calendar-demo {
  width: 100%;
  max-width: 420px;
}
</style>
