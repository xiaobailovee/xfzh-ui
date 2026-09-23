<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal } from 'xfzh-ui-vue'

const open = ref(false)
</script>

<template>
  <xf-button type="primary" @click="open = true">可拖拽</xf-button>
  <xf-modal v-model="open" title="拖动标题栏" draggable footer>
    按住标题栏移动弹窗。关闭按钮和底部按钮不会触发拖拽。
  </xf-modal>
</template>
