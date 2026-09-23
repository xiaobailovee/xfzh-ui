<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal } from 'xfzh-ui-vue'

const open = ref(false)
</script>

<template>
  <xf-button type="primary" @click="open = true">自定义底部</xf-button>
  <xf-modal v-model="open" title="发布前确认">
    需要完全自定义底部时，使用 footer 插槽替换默认按钮。
    <template #footer>
      <xf-button @click="open = false">返回修改</xf-button>
      <xf-button type="primary" @click="open = false">确认发布</xf-button>
    </template>
  </xf-modal>
</template>
