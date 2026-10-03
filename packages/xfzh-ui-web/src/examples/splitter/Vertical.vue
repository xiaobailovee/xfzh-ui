<script setup lang="ts">
import { XfSplitter, XfSplitterPanel } from 'xfzh-ui-vue'
</script>

<template>
  <xf-splitter layout="vertical" class="doc-splitter-stage doc-splitter-stage--tall">
    <xf-splitter-panel :default-size="110" :min="60">
      <div class="doc-splitter-pane">上方面板</div>
    </xf-splitter-panel>
    <xf-splitter-panel :min="80">
      <div class="doc-splitter-pane doc-splitter-pane--alt">拖动中间分隔条调整高度</div>
    </xf-splitter-panel>
  </xf-splitter>
</template>
