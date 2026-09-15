<script setup lang="ts">
import { XfAlert, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" style="width: 100%">
    <xf-alert type="info" title="花青只作信息色" closable>
      主色是溪蓝，信息提示才用花青，避免和按钮主色打架。
    </xf-alert>
    <xf-alert type="success" title="提交成功">浮萍绿表示成功，和溪蓝刻意拉开。</xf-alert>
    <xf-alert type="warning" title="请核对">萱草黄用于需要注意、但还不是错误的情况。</xf-alert>
    <xf-alert type="danger" title="不可恢复">朱砂只出现在危险操作上。</xf-alert>
  </xf-space>
</template>
