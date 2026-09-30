<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfDrawer } from 'xfzh-ui-vue'

const open = ref(false)
</script>

<template>
  <xf-button type="primary" @click="open = true">打开抽屉</xf-button>
  <xf-drawer v-model="open" title="侧边面板">
    抽屉从页面边缘滑出，适合承载表单、详情或临时设置。点击遮罩、右上角关闭按钮或按
    Esc 均可关闭。
  </xf-drawer>
</template>
