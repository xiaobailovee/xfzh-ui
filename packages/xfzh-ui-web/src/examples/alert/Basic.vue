<script setup lang="ts">
import { XfAlert, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" style="width: 100%">
    <xf-alert type="info" title="消息提示" closable>这是一条消息提示。</xf-alert>
    <xf-alert type="success" title="成功提示">这是一条成功提示。</xf-alert>
    <xf-alert type="warning" title="警告提示">这是一条警告提示。</xf-alert>
    <xf-alert type="danger" title="错误提示">这是一条错误提示。</xf-alert>
  </xf-space>
</template>
