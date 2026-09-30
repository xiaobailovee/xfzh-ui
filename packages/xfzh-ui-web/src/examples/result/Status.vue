<script setup lang="ts">
import { XfResult } from 'xfzh-ui-vue'
</script>

<template>
  <div class="result-grid">
    <xf-result status="success" title="操作成功" description="设置已保存并生效。" />
    <xf-result status="warning" title="需要注意" description="存储空间将在 7 天内用尽。" />
    <xf-result status="danger" title="操作失败" description="网络连接中断，请稍后重试。" />
    <xf-result status="info" title="暂无结果" description="调整筛选条件后再试一次。" />
  </div>
</template>

<style scoped>
.result-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
</style>
