<script setup lang="ts">
import { ref } from 'vue'
import { XfTabPane, XfTabs } from 'xfzh-ui-vue'

const active = ref('notes')
</script>

<template>
  <xf-tabs v-model="active">
    <xf-tab-pane name="notes" label="札记">记录随手写下的文字。</xf-tab-pane>
    <xf-tab-pane name="library" label="文库">按主题归档的篇目。</xf-tab-pane>
    <xf-tab-pane name="search" label="检索">按标题或正文查找。</xf-tab-pane>
  </xf-tabs>
</template>
