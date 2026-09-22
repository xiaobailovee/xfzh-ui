<script setup lang="ts">
import { ref } from 'vue'
import { XfTabs } from 'xfzh-ui-vue'
import type { XfTabItemData } from 'xfzh-ui-vue'

let seed = 3
const active = ref('1')
const items = ref<XfTabItemData[]>([
  { name: '1', label: '札记 1', content: '第一篇。' },
  { name: '2', label: '札记 2', content: '第二篇。' },
])

function add() {
  const name = String(++seed)
  items.value.push({ name, label: `札记 ${name}`, content: `第 ${name} 篇。` })
  active.value = name
}

function remove(name: string) {
  const index = items.value.findIndex((item) => item.name === name)
  if (index < 0) return
  items.value.splice(index, 1)
  if (active.value === name) {
    const next = items.value[index] ?? items.value[index - 1]
    active.value = next?.name ?? ''
  }
}
</script>

<template>
  <xf-tabs v-model="active" editable :items="items" @tab-add="add" @tab-remove="remove">
    <template #panel="{ item }">{{ item?.content }}</template>
  </xf-tabs>
</template>
