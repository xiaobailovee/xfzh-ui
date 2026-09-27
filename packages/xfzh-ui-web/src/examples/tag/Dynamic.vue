<script setup lang="ts">
import { ref } from 'vue'
import { XfInput, XfSpace, XfTag } from 'xfzh-ui-vue'

const items = ref(['溪蓝', '札痕'])
const text = ref('')

function add() {
  const value = text.value.trim()
  if (value && !items.value.includes(value)) items.value.push(value)
  text.value = ''
}

function remove(index: number) {
  items.value.splice(index, 1)
}
</script>

<template>
  <xf-space :size="8" align="center">
    <xf-tag v-for="(item, index) in items" :key="item" type="primary" closable @close="remove(index)">
      {{ item }}
    </xf-tag>
    <xf-input v-model="text" size="sm" placeholder="输入后回车添加" style="width: 150px" @keydown.enter="add" />
  </xf-space>
</template>
