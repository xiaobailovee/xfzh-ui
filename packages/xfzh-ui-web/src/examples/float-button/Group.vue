<script setup lang="ts">
import { ref } from 'vue'
import { XfFloatButton, XfFloatButtonGroup } from '@xfzh/ui'

const open = ref(false)
const last = ref('')
</script>

<template>
  <div class="float-stage">
    <p class="float-stage__hint">点击右下角按钮展开更多操作{{ last ? `，已选择：${last}` : '' }}</p>
    <xf-float-button-group v-model:open="open" trigger="click" icon="menu" tooltip="更多操作" :right="16" :bottom="16">
      <xf-float-button type="primary" icon="plus" tooltip="新建" @click="last = '新建'" />
      <xf-float-button icon="search" tooltip="搜索" @click="last = '搜索'" />
      <xf-float-button icon="share" tooltip="分享" @click="last = '分享'" />
      <xf-float-button icon="chevron-up" tooltip="回到顶部" @click="last = '回到顶部'" />
    </xf-float-button-group>
  </div>
</template>

<style scoped>
.float-stage {
  position: relative;
  height: 320px;
  overflow: hidden;
  border: 1px solid var(--xf-color-border);
  border-radius: 10px;
  transform: translateZ(0);
}

.float-stage__hint {
  margin: 0;
  padding: 16px;
  color: var(--xf-color-text-secondary);
  font-size: 13px;
}
</style>
