<script setup lang="ts">
import { XfSplitter, XfSplitterPanel } from 'xfzh-ui-vue'
</script>

<template>
  <xf-splitter class="doc-splitter-stage">
    <xf-splitter-panel :default-size="180" :min="80">
      <div class="doc-splitter-pane">左侧面板</div>
    </xf-splitter-panel>
    <xf-splitter-panel :min="120">
      <div class="doc-splitter-pane doc-splitter-pane--alt">拖动中间分隔条调整宽度</div>
    </xf-splitter-panel>
  </xf-splitter>
</template>
