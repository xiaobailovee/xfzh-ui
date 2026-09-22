<script setup lang="ts">
import { ref } from 'vue'
import { XfTabs } from 'xfzh-ui-vue'

const active = ref('notes')
</script>

<template>
  <xf-tabs v-model="active" :items="[
    { name: 'notes', label: '札记', content: '记录随手写下的文字。' },
    { name: 'library', label: '文库', content: '按主题归档的篇目。' },
    { name: 'search', label: '检索', content: '按标题或正文查找。' },
  ]" />
</template>
