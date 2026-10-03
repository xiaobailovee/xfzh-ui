<script setup lang="ts">
import { XfButton, XfDropdown, XfDropdownItem, XfDropdownMenu, message } from 'xfzh-ui-vue'
</script>

<template>
  <xf-dropdown trigger="click" @command="message.info(String($event))">
    <xf-button>插槽结构</xf-button>
    <template #dropdown>
      <xf-dropdown-menu>
        <xf-dropdown-item command="edit" icon="pencil">编辑</xf-dropdown-item>
        <xf-dropdown-item command="copy" icon="copy">复制</xf-dropdown-item>
        <xf-dropdown-item command="remove" icon="trash" danger divided>删除</xf-dropdown-item>
      </xf-dropdown-menu>
    </template>
  </xf-dropdown>
</template>
