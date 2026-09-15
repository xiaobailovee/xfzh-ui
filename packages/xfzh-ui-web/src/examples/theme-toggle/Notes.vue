<script setup lang="ts">
import { XfAlert, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" style="width: 100%">
    <xf-alert title="覆盖范围">
      过渡拍的是整份文档快照。原生 HTML 与
      <code>xf-*</code>
      组件只要还在当前页面里，都会一起切换，包括固定顶栏和弹层。
    </xf-alert>
    <xf-alert type="warning" title="颜色从哪里来">
      颜色变化依赖
      <code>--xf-*</code>
      变量或
      <code>[data-theme]</code>
      。页面里写死的色值位置仍在快照中，但不会跟着变成另一套主题。
    </xf-alert>
    <xf-alert type="info" title="何时没有动画">
      浏览器不支持整页视图过渡，或系统开启「减少动效」时，会直接切换主题，不播放过渡。
    </xf-alert>
    <xf-alert type="warning" title="无法逐像素过渡的内容">
      <code>canvas</code>、视频、iframe 内部画面会整块替换，不会在画布里插值。
    </xf-alert>
  </xf-space>
</template>
