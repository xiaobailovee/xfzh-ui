<script setup lang="ts">
import { XfCard, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="16" align="stretch">
    <xf-card header="始终投影" style="width: 220px">内容保持投影。</xf-card>
    <xf-card header="悬停投影" shadow="hover" style="width: 220px">移入时出现投影。</xf-card>
    <xf-card header="无投影" shadow="never" style="width: 220px">始终不带投影。</xf-card>
  </xf-space>
</template>
