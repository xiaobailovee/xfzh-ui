<script setup lang="ts">
import { XfSpace, XfTabPane, XfTabs } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="24">
    <xf-tabs>
      <xf-tab-pane name="keep" label="保持">离开后仍保留文档状态。</xf-tab-pane>
      <xf-tab-pane name="lazy" label="按需渲染" lazy>首次选中后才渲染，之后保持。</xf-tab-pane>
      <xf-tab-pane name="force" label="预渲染" force-render>即使未选中也会预先渲染。</xf-tab-pane>
    </xf-tabs>
    <xf-tabs destroy-on-hide>
      <xf-tab-pane name="a" label="销毁 A">离开后销毁，再次进入会重新渲染。</xf-tab-pane>
      <xf-tab-pane name="b" label="销毁 B">同样在隐藏时卸载。</xf-tab-pane>
    </xf-tabs>
  </xf-space>
</template>
