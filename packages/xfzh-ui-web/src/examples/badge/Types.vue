<script setup lang="ts">
import { XfBadge, XfButton, XfIcon, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="20">
    <xf-badge :value="5">
      <xf-icon name="bell" :size="24" />
    </xf-badge>
    <xf-badge :value="2" type="primary">
      <xf-icon name="mail" :size="24" />
    </xf-badge>
    <xf-badge :value="12" type="warning">
      <xf-button>待办</xf-button>
    </xf-badge>
    <xf-badge value="审" type="success">
      <xf-button>待审核</xf-button>
    </xf-badge>
    <xf-badge :value="3" type="info">
      <xf-button>草稿</xf-button>
    </xf-badge>
  </xf-space>
</template>
