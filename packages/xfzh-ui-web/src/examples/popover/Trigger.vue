<script setup lang="ts">
import { XfButton, XfPopover } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="16">
    <xf-popover trigger="hover" content="悬停即可出现" placement="top">
      <xf-button plain>悬停触发</xf-button>
    </xf-popover>
    <xf-popover trigger="focus" content="聚焦后出现，失焦消失" placement="top">
      <xf-button plain>聚焦触发</xf-button>
    </xf-popover>
    <xf-popover trigger="click" content="再次点击或点外部关闭" placement="top">
      <xf-button plain>点击触发</xf-button>
    </xf-popover>
  </xf-space>
</template>
