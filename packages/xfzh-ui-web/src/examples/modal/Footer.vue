<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal, XfSpace } from 'xfzh-ui-vue'
import type { XfModalFooterAlign } from 'xfzh-ui-vue'

const open = ref(false)
const align = ref<XfModalFooterAlign>('end')
const loading = ref(false)

function confirm() {
  loading.value = true
  window.setTimeout(() => {
    loading.value = false
    open.value = false
  }, 700)
}
</script>

<template>
  <div class="doc-demo-play">
    <xf-space wrap>
      <xf-button type="primary" @click="open = true">需要确认</xf-button>
      <xf-button size="sm" :type="align === 'start' ? 'primary' : 'default'" @click="align = 'start'">居左</xf-button>
      <xf-button size="sm" :type="align === 'center' ? 'primary' : 'default'" @click="align = 'center'">居中</xf-button>
      <xf-button size="sm" :type="align === 'end' ? 'primary' : 'default'" @click="align = 'end'">居右</xf-button>
    </xf-space>
    <xf-modal
      v-model="open"
      title="保存札记"
      footer
      cancel-text="留下"
      ok-text="保存"
      :ok-loading="loading"
      :close-on-ok="false"
      :footer-align="align"
      @ok="confirm"
    >
      底部的取消与确定可以改文案、加载状态和对齐位置。确定会在保存结束后关闭。
    </xf-modal>
  </div>
</template>
