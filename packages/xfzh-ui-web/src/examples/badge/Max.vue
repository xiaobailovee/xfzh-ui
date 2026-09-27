<script setup lang="ts">
import { XfBadge, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="24">
    <xf-badge :value="9">
      <xf-button>评论</xf-button>
    </xf-badge>
    <xf-badge :value="99" :max="99">
      <xf-button>点赞</xf-button>
    </xf-badge>
    <xf-badge :value="999" :max="99">
      <xf-button>收藏</xf-button>
    </xf-badge>
  </xf-space>
</template>
