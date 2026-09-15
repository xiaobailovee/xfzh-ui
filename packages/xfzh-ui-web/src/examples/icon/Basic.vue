<script setup lang="ts">
import { XfIcon, XfSpace } from 'xfzh-ui-vue'
import { iconNames } from 'xfzh-icons'
</script>

<template>
  <xf-space wrap :size="16">
    <xf-space v-for="name in iconNames" :key="name" direction="vertical" align="center" :size="6">
      <xf-icon :name="name" :size="22" />
      <span style="font-size: 12px; color: var(--xf-color-text-tertiary)">{{ name }}</span>
    </xf-space>
  </xf-space>
</template>
