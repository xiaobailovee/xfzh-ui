<script setup lang="ts">
import { ref } from 'vue'
import { XfTabs } from 'xfzh-ui-vue'

const active = ref('notes')
</script>

<template>
  <xf-tabs
    v-model="active"
    :items="[
      { name: 'notes', label: '札记', content: '可切换。' },
      { name: 'locked', label: '锁定', disabled: true, content: '不可切换。' },
      { name: 'library', label: '文库', content: '可切换。' },
    ]"
  />
</template>
