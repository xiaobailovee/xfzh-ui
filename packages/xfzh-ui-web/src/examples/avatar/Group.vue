<script setup lang="ts">
import { XfAvatar, XfAvatarGroup } from 'xfzh-ui-vue'
</script>

<template>
  <xf-avatar-group :max="3">
    <xf-avatar src="/images/avatar.jpg" alt="头像" />
    <xf-avatar icon="user" />
    <xf-avatar>溪</xf-avatar>
    <xf-avatar src="/images/avatar.jpg" alt="头像" />
    <xf-avatar>浮</xf-avatar>
  </xf-avatar-group>
</template>
