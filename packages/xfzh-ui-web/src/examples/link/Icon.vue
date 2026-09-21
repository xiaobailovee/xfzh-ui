<script setup lang="ts">
import { XfLink, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space wrap>
    <xf-link type="primary" icon="link">带图标</xf-link>
    <xf-link type="primary" icon="external" href="https://github.com" target="_blank">外部链接</xf-link>
    <xf-link type="success" icon="check">完成</xf-link>
    <xf-link type="danger" icon="trash">删除</xf-link>
  </xf-space>
</template>
