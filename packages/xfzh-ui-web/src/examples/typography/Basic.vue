<script setup lang="ts">
import { XfParagraph, XfText, XfTitle } from 'xfzh-ui-vue'
</script>

<template>
  <div>
    <xf-title :level="3">标题</xf-title>
    <xf-paragraph>
      这是一段正文。用于展示标题、段落与内联文本的层级关系，可与强调、代码、高亮、删除线等修饰组合使用。
    </xf-paragraph>
    <xf-text type="primary">主要</xf-text>
    <xf-text> · </xf-text>
    <xf-text strong>加粗</xf-text>
    <xf-text> · </xf-text>
    <xf-text code>code</xf-text>
    <xf-text> · </xf-text>
    <xf-text mark>高亮</xf-text>
    <xf-text> · </xf-text>
    <xf-text deleted>删除线</xf-text>
  </div>
</template>
