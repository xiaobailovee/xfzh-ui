<script setup lang="ts">
import { XfButton, XfDropdown } from 'xfzh-ui-vue'
</script>

<template>
  <xf-dropdown
    trigger="click"
    :items="[
      { key: 'edit', label: '编辑', icon: 'pencil' },
      { key: 'copy', label: '复制', icon: 'copy' },
      { key: 'remove', label: '删除', icon: 'trash', danger: true },
    ]"
  >
    <xf-button type="primary">带图标</xf-button>
  </xf-dropdown>
</template>
