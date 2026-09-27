<script setup lang="ts">
import { XfAvatar, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="16" align="center">
    <xf-avatar src="/images/avatar.jpg" size="small" alt="小" />
    <xf-avatar src="/images/avatar.jpg" alt="默认" />
    <xf-avatar src="/images/avatar.jpg" size="large" alt="大" />
    <xf-avatar src="/images/avatar.jpg" :size="72" alt="72" />
  </xf-space>
</template>
