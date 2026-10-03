<script setup lang="ts">
import { XfSplitter, XfSplitterPanel } from 'xfzh-ui-vue'
</script>

<template>
  <xf-splitter class="doc-splitter-stage">
    <xf-splitter-panel :default-size="200" :min="140" :max="280">
      <div class="doc-splitter-pane">最小 140，最大 280</div>
    </xf-splitter-panel>
    <xf-splitter-panel :min="160">
      <div class="doc-splitter-pane doc-splitter-pane--alt">越过限制后分隔条不再继续移动</div>
    </xf-splitter-panel>
  </xf-splitter>
</template>
