<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal, XfSpace } from 'xfzh-ui-vue'

const open = ref(false)
const loading = ref(true)

function show() {
  loading.value = true
  open.value = true
}
</script>

<template>
  <div class="doc-demo-play">
    <xf-space>
      <xf-button type="primary" @click="show">打开加载中的弹窗</xf-button>
      <xf-button size="sm" @click="loading = !loading">{{ loading ? '结束加载' : '开始加载' }}</xf-button>
    </xf-space>
    <xf-modal v-model="open" title="同步札记" :loading="loading">
      加载时内容区会盖上一层状态，标题栏和关闭按钮仍可使用。
    </xf-modal>
  </div>
</template>
