<script setup lang="ts">
import { XfAvatar, XfBadge, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="24">
    <xf-badge dot>
      <xf-avatar src="/images/avatar.jpg" alt="头像" />
    </xf-badge>
    <xf-badge dot>
      <xf-button>通知</xf-button>
    </xf-badge>
    <xf-badge dot hidden>
      <xf-button>已读</xf-button>
    </xf-badge>
  </xf-space>
</template>
