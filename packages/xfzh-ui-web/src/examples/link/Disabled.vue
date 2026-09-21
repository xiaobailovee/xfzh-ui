<script setup lang="ts">
import { XfLink, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space wrap>
    <xf-link type="primary">可用</xf-link>
    <xf-link type="primary" disabled>禁用</xf-link>
    <xf-link type="primary" :underline="true" disabled>禁用且带下划线</xf-link>
  </xf-space>
</template>
