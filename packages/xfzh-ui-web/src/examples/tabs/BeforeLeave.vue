<script setup lang="ts">
import { ref } from 'vue'
import { XfTabs } from 'xfzh-ui-vue'

const active = ref('notes')

function beforeLeave(next: string) {
  if (next === 'leave') return window.confirm('确定离开当前页？')
  return true
}
</script>

<template>
  <xf-tabs
    v-model="active"
    :before-leave="beforeLeave"
    :items="[
      { name: 'notes', label: '札记', content: '切换到「离开」时会先确认。' },
      { name: 'leave', label: '离开', content: '已确认后进入此页。' },
    ]"
  />
</template>
