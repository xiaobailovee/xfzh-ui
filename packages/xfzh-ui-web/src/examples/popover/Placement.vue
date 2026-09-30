<script setup lang="ts">
import { XfButton, XfPopover, XfSpace } from 'xfzh-ui-vue'

const placements = ['top', 'bottom', 'left', 'right'] as const
</script>

<template>
  <xf-space :size="12">
    <xf-popover v-for="placement in placements" :key="placement" :placement="placement" content="气泡卡片" trigger="click">
      <xf-button size="sm" plain>{{ placement }}</xf-button>
    </xf-popover>
  </xf-space>
</template>
