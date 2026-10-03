<script setup lang="ts">
import { XfButton, XfFlex } from 'xfzh-ui-vue'
</script>

<template>
  <xf-flex align="center" :gap="12">
    <span>行内容器</span>
    <xf-flex inline :gap="8" align="center">
      <xf-button size="sm">取消</xf-button>
      <xf-button size="sm" type="primary">确定</xf-button>
    </xf-flex>
    <span>与文字同一行</span>
  </xf-flex>
</template>
