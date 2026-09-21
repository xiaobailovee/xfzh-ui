<script setup lang="ts">
import { XfSpace, XfTitle } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="12">
    <xf-title :level="1">一级标题</xf-title>
    <xf-title :level="2">二级标题</xf-title>
    <xf-title :level="3">三级标题</xf-title>
    <xf-title :level="4">四级标题</xf-title>
    <xf-title :level="5">五级标题</xf-title>
  </xf-space>
</template>
