<script setup lang="ts">
import { XfSplitter, XfSplitterPanel } from 'xfzh-ui-vue'
</script>

<template>
  <xf-splitter class="doc-splitter-stage doc-splitter-stage--tall">
    <xf-splitter-panel :default-size="160" :min="80">
      <div class="doc-splitter-pane">侧栏</div>
    </xf-splitter-panel>
    <xf-splitter-panel>
      <xf-splitter layout="vertical" style="height: 100%; border: 0; border-radius: 0">
        <xf-splitter-panel :default-size="100" :min="60">
          <div class="doc-splitter-pane">上方内容</div>
        </xf-splitter-panel>
        <xf-splitter-panel :min="80">
          <div class="doc-splitter-pane doc-splitter-pane--alt">下方内容</div>
        </xf-splitter-panel>
      </xf-splitter>
    </xf-splitter-panel>
  </xf-splitter>
</template>
