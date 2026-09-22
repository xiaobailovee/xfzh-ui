<script setup lang="ts">
import { XfIcon, XfNavbar } from 'xfzh-ui-vue'
</script>

<template>
  <xf-navbar>
    <template #brand>溪浮札痕</template>
    <template #extra>
      <xf-icon name="search" :size="16" />
      <xf-icon name="bell" :size="16" />
      <xf-icon name="user" :size="16" />
    </template>
  </xf-navbar>
</template>
