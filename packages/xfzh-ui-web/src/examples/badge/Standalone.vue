<script setup lang="ts">
import { XfBadge, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="16" align="center">
    <xf-badge :value="6" />
    <xf-badge :value="6" type="primary" />
    <xf-badge dot />
    <xf-badge value="99+" :max="99" />
  </xf-space>
</template>
