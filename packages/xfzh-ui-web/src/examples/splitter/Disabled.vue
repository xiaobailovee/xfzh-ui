<script setup lang="ts">
import { XfSplitter, XfSplitterPanel } from 'xfzh-ui-vue'
</script>

<template>
  <xf-splitter class="doc-splitter-stage">
    <xf-splitter-panel :default-size="180" :resizable="false">
      <div class="doc-splitter-pane">固定宽度</div>
    </xf-splitter-panel>
    <xf-splitter-panel>
      <div class="doc-splitter-pane doc-splitter-pane--alt">右侧可随容器变化，中间不可拖拽</div>
    </xf-splitter-panel>
  </xf-splitter>
</template>
