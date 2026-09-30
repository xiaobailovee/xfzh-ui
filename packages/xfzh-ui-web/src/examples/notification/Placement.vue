<script setup lang="ts">
import { XfButton, XfSpace, notification } from 'xfzh-ui-vue'
import type { XfNotificationPlacement } from 'xfzh-ui-vue'

const PLACEMENTS: Array<{ value: XfNotificationPlacement; label: string }> = [
  { value: 'top-right', label: '右上角' },
  { value: 'top-left', label: '左上角' },
  { value: 'bottom-right', label: '右下角' },
  { value: 'bottom-left', label: '左下角' },
]

function show(placement: XfNotificationPlacement, label: string) {
  notification.open({ title: label, content: '通知会按角落分组堆叠', placement, duration: 0 })
}
</script>

<template>
  <xf-space>
    <xf-button v-for="p in PLACEMENTS" :key="p.value" @click="show(p.value, p.label)">
      {{ p.label }}
    </xf-button>
  </xf-space>
</template>
