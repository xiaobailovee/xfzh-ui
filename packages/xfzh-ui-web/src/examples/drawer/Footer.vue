<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfDrawer } from 'xfzh-ui-vue'

const open = ref(false)
</script>

<template>
  <xf-button type="primary" @click="open = true">打开抽屉</xf-button>
  <xf-drawer v-model="open" title="操作区">
    传入 footer 插槽即可在底部展示操作按钮，点击后调用 close 关闭抽屉。
    <template #footer="{ close }">
      <xf-button @click="close">取消</xf-button>
      <xf-button type="primary" @click="close">确定</xf-button>
    </template>
  </xf-drawer>
</template>
