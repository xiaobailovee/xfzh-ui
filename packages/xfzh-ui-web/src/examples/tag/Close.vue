<script setup lang="ts">
import { ref } from 'vue'
import { XfSpace, XfTag } from 'xfzh-ui-vue'

const visible = ref(true)
</script>

<template>
  <xf-space :size="8">
    <xf-tag closable>可关闭</xf-tag>
    <xf-tag type="primary" closable>可关闭</xf-tag>
    <xf-tag v-if="visible" type="danger" closable @close="visible = false">点关闭后移除</xf-tag>
    <xf-tag v-if="!visible" closable @click="visible = true">已被移除，点此恢复</xf-tag>
  </xf-space>
</template>
