<script setup lang="ts">
import { XfSplitter, XfSplitterPanel } from 'xfzh-ui-vue'
</script>

<template>
  <xf-splitter lazy class="doc-splitter-stage">
    <xf-splitter-panel :default-size="180" :min="80">
      <div class="doc-splitter-pane">延迟拖拽</div>
    </xf-splitter-panel>
    <xf-splitter-panel :min="120">
      <div class="doc-splitter-pane doc-splitter-pane--alt">拖动时只显示预览线，松开后再改变宽度</div>
    </xf-splitter-panel>
  </xf-splitter>
</template>
