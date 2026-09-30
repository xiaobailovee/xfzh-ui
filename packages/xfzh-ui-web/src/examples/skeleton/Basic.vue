<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfSkeleton, XfCard } from 'xfzh-ui-vue'

const loading = ref(true)

function toggle() {
  loading.value = !loading.value
}
</script>

<template>
  <xf-button type="primary" @click="toggle">{{ loading ? '停止加载' : '重新加载' }}</xf-button>
  <xf-card style="margin-top: 12px">
    <xf-skeleton :loading="loading" :rows="3">
      <p style="margin: 0">
        溪蓝是一种介于蓝与青之间的颜色，安静而不失明亮。这里是一段模拟的真实内容，
        加载结束后会替换骨架屏。
      </p>
    </xf-skeleton>
  </xf-card>
</template>
