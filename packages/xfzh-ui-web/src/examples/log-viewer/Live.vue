<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { XfLogViewer } from '@xfzh/ui'

const logs = ref<string[]>([
  '2026-12-17 09:00:01 INFO  service started',
  '2026-12-17 09:00:04 INFO  worker ready',
])
let timer: ReturnType<typeof setInterval> | undefined
const levels = ['INFO', 'DEBUG', 'WARN', 'ERROR']

function nextLine(index: number) {
  const level = levels[index % levels.length]
  const stamp = new Date().toLocaleTimeString('zh-CN', { hour12: false })
  return `${stamp} ${level}  job #${index} handled in ${40 + (index % 7) * 15}ms`
}

onMounted(() => {
  let index = 1
  timer = setInterval(() => {
    logs.value = [...logs.value, nextLine(index++)].slice(-200)
  }, 900)
})

onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <xf-log-viewer title="实时日志" :logs="logs" :height="240" />
</template>
