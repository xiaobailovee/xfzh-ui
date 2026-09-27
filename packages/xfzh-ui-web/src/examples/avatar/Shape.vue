<script setup lang="ts">
import { XfAvatar, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="16" align="center">
    <xf-avatar src="/images/avatar.jpg" alt="圆形" />
    <xf-avatar src="/images/avatar.jpg" shape="square" alt="方形" />
  </xf-space>
</template>
