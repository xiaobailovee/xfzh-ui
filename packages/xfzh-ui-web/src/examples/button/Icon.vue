<script setup lang="ts">
import { XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space wrap>
    <xf-button type="primary" icon="search">搜索</xf-button>
    <xf-button icon="plus">新增</xf-button>
    <xf-button type="danger" icon="trash">删除</xf-button>
    <xf-button type="primary" circle icon="pencil" />
  </xf-space>
</template>
