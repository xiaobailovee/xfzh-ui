<script setup lang="ts">
import { XfButton, XfResult } from 'xfzh-ui-vue'
</script>

<template>
  <xf-result status="success" title="发布成功" description="草稿已同步到线上，访客可以正常访问。">
    <xf-button type="primary">返回首页</xf-button>
    <xf-button>继续编辑</xf-button>
  </xf-result>
</template>
