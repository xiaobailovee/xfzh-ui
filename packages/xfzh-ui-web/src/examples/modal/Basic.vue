<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal } from 'xfzh-ui-vue'

const open = ref(false)
</script>

<template>
  <xf-button type="primary" @click="open = true">打开弹窗</xf-button>
  <xf-modal v-model="open" title="札记">
    在当前页面上展开一块内容。不配置底部按钮时，只保留标题、正文和关闭操作。
  </xf-modal>
</template>
