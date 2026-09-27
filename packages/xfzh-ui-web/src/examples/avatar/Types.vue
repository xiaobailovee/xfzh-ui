<script setup lang="ts">
import { XfAvatar, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="16" align="center">
    <xf-avatar src="/images/avatar.jpg" alt="图片头像" />
    <xf-avatar icon="user" alt="图标头像" />
    <xf-avatar alt="文字头像">溪</xf-avatar>
  </xf-space>
</template>
