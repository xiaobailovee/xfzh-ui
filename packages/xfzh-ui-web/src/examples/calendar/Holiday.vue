<script setup lang="ts">
import { ref } from 'vue'
import { parseHolidays, XfButton, XfCalendar, XfSpace, type XfCalendarHoliday } from '@xfzh/ui'

const day = ref('2026-09-01')
const file = ref<HTMLInputElement>()
const hint = ref('已载入 3 天格式示例')
const sample = `[
  { "date": "2026-09-26", "type": "rest" },
  { "date": "2026-09-27", "type": "rest" },
  { "date": "2026-09-20", "type": "work" }
]`
const holidays = ref<XfCalendarHoliday[]>(parseHolidays(sample))

async function onFile(event: Event) {
  const input = event.target as HTMLInputElement
  const picked = input.files?.[0]
  input.value = ''
  if (!picked) return
  try {
    const list = parseHolidays(await picked.text())
    if (!list.length) {
      hint.value = '文件里没有可用的日期'
      return
    }
    holidays.value = list
    hint.value = `已导入 ${list.length} 天`
  } catch (error) {
    hint.value = error instanceof Error && error.message === '文件不是合法的 JSON'
      ? error.message
      : '文件里没有可用的日期'
  }
}
</script>

<template>
  <xf-space direction="vertical" :size="16" style="width: 100%" class="calendar-demo">
    <span>下列日期只用来说明文件格式，并不是已经公布的放假安排。rest 标休假，work 标调休上班。导入本地 JSON 后按文件标注，组件不会请求外网。</span>
    <pre class="calendar-holiday__sample">{{ sample }}</pre>
    <xf-space>
      <xf-button @click="file?.click()">导入 JSON</xf-button>
      <span>{{ hint }}</span>
    </xf-space>
    <input ref="file" type="file" accept=".json,application/json" hidden @change="onFile" />
    <xf-calendar v-model="day" :holidays="holidays" value-format="YYYY-MM-DD" />
    <span>{{ day }}</span>
  </xf-space>
</template>

<style scoped>
.calendar-holiday__sample {
  margin: 0;
  padding: 12px 16px;
  overflow: auto;
  color: var(--xf-color-text);
  font-size: 13px;
  line-height: 1.6;
  white-space: pre;
  background: var(--xf-color-bg-muted);
  border-radius: var(--xf-radius-s);
}
</style>

<style scoped>
.calendar-demo {
  width: 100%;
  max-width: 420px;
}
</style>
