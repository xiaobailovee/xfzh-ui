<script setup lang="ts">
import { ref } from 'vue'
import { XfAvatar, XfBadge, XfButton, XfSpace } from 'xfzh-ui-vue'

const chat = ref(true)
const notice = ref(true)
</script>

<template>
  <xf-space :size="32" align="center">
    <xf-badge :value="2" draggable :hidden="!chat" @read="chat = false">
      <xf-avatar src="/images/avatar.jpg" alt="头像" />
    </xf-badge>
    <xf-badge :value="5" type="primary" draggable :hidden="!notice" @read="notice = false">
      <xf-button>通知</xf-button>
    </xf-badge>
    <xf-space :size="8">
      <xf-button v-if="!chat" size="sm" plain @click="chat = true">恢复会话角标</xf-button>
      <xf-button v-if="!notice" size="sm" plain @click="notice = true">恢复通知角标</xf-button>
    </xf-space>
  </xf-space>
  <p style="margin: 12px 0 0; color: var(--xf-color-text-tertiary)">
    按住角标向外拖动，黏液拉长；拉离原位后松手即标为已读。拉回原处松手则弹回，保持未读。
  </p>
</template>
