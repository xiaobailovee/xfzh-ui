<script setup lang="ts">
import { XfAlert, XfSpace } from '@xfzh/ui'
</script>

<template>
  <xf-space direction="vertical" style="width: 100%">
    <xf-alert title="覆盖范围">
      过渡基于整份文档快照实现。原生 HTML 与
      <code>xf-*</code>
      组件只要位于当前页面内，都会一并完成切换，包括固定顶栏与弹层。
    </xf-alert>
    <xf-alert type="warning" title="颜色的来源">
      颜色变化依赖
      <code>--xf-*</code>
      变量或
      <code>[data-theme]</code>
      。页面中硬编码的色值同样包含在快照内，但不会随主题切换而改变。
    </xf-alert>
    <xf-alert type="info" title="不播放动画的情况">
      浏览器不支持视图过渡，或系统开启「减少动效」时，将直接切换主题，不播放过渡动画。
    </xf-alert>
    <xf-alert type="warning" title="无法逐像素过渡的内容">
      <code>canvas</code>、视频与 iframe 内部画面会整块替换，无法在画布内插值。
    </xf-alert>
  </xf-space>
</template>
