<script setup lang="ts">
import { XfParagraph, XfSpace, XfText } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" style="max-width: 320px">
    <xf-text ellipsis>单行文本超出容器宽度时省略显示，用于标题或摘要。</xf-text>
    <xf-paragraph ellipsis>
      段落同样支持省略。溪浮札痕用于展示较长正文在受限宽度下的收束效果，避免撑破布局。
    </xf-paragraph>
  </xf-space>
</template>
