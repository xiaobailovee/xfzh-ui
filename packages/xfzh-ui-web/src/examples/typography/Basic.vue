<script setup lang="ts">
import { XfParagraph, XfText, XfTitle } from 'xfzh-ui-vue'
</script>

<template>
  <div>
    <xf-title :level="3">溪浮札痕</xf-title>
    <xf-paragraph>
      溪水有青，札上有墨。组件库的文字层级用宣纸底上的松烟字来铺，主色只在需要被看见的时候出现。
    </xf-paragraph>
    <xf-text type="primary">溪蓝</xf-text>
    <xf-text> · </xf-text>
    <xf-text strong>强调</xf-text>
    <xf-text> · </xf-text>
    <xf-text code>XfText</xf-text>
    <xf-text> · </xf-text>
    <xf-text mark>朱砂不当主色</xf-text>
    <xf-text> · </xf-text>
    <xf-text deleted>删除线</xf-text>
  </div>
</template>
