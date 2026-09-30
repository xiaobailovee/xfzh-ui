<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfCard, XfSpin } from 'xfzh-ui-vue'

const loading = ref(true)

function toggle() {
  loading.value = !loading.value
}
</script>

<template>
  <xf-button type="primary" @click="toggle">{{ loading ? '完成加载' : '重新加载' }}</xf-button>
  <xf-card style="margin-top: 12px">
    <xf-spin :loading="loading" text="正在同步">
      <p style="margin: 0">
        溪蓝是一种介于蓝与青之间的颜色。加载结束后，这段内容会以完整的透明度展示出来。
      </p>
    </xf-spin>
  </xf-card>
</template>
