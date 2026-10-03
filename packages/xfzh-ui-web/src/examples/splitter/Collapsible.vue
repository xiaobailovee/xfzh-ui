<script setup lang="ts">
import { XfSplitter, XfSplitterPanel } from 'xfzh-ui-vue'
</script>

<template>
  <xf-splitter class="doc-splitter-stage">
    <xf-splitter-panel :default-size="180" :min="80" collapsible>
      <div class="doc-splitter-pane">点分隔条上的按钮收起左侧</div>
    </xf-splitter-panel>
    <xf-splitter-panel :min="120">
      <div class="doc-splitter-pane doc-splitter-pane--alt">主内容区</div>
    </xf-splitter-panel>
  </xf-splitter>
</template>
