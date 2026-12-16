<script setup lang="ts">
import { XfFloatButton, XfSpace } from '@xfzh/ui'
</script>

<template>
  <xf-space :size="16" align="center">
    <xf-float-button inline icon="plus" />
    <xf-float-button inline type="primary" icon="plus" />
    <xf-float-button inline shape="square" icon="share" description="分享" />
    <xf-float-button inline type="primary" shape="square" icon="download" description="下载" />
  </xf-space>
</template>
