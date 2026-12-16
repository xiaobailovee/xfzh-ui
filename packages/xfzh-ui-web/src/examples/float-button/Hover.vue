<script setup lang="ts">
import { XfFloatButton, XfFloatButtonGroup } from '@xfzh/ui'
</script>

<template>
  <div class="float-stage">
    <p class="float-stage__hint">悬停展开，方形按钮组，向上弹出。</p>
    <xf-float-button-group trigger="hover" shape="square" placement="bottom" icon="sliders" :right="16" :bottom="16">
      <xf-float-button icon="zoom-in" tooltip="放大" />
      <xf-float-button icon="zoom-out" tooltip="缩小" />
      <xf-float-button icon="rotate-ccw" tooltip="重置" />
    </xf-float-button-group>
  </div>
</template>

<style scoped>
.float-stage {
  position: relative;
  height: 250px;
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
