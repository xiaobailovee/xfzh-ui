<script setup lang="ts">
import { XfAvatar, XfBadge, XfIcon, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="24">
    <xf-badge :value="12">
      <xf-avatar src="/images/avatar.jpg" alt="头像" />
    </xf-badge>
    <xf-badge :value="8">
      <xf-button>回复</xf-button>
    </xf-badge>
    <xf-badge value="新">
      <xf-button>公告</xf-button>
    </xf-badge>
  </xf-space>
</template>
