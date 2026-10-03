<script setup lang="ts">
import { XfButton, XfDropdown, message } from 'xfzh-ui-vue'

const items = [
  { key: 'profile', label: '个人资料' },
  { key: 'setting', label: '偏好设置' },
  { key: 'logout', label: '退出登录', danger: true },
]

function onCommand(command: string | number) {
  message.info(String(command))
}
</script>

<template>
  <xf-dropdown :items="items" @command="onCommand">
    <xf-button>悬停展开</xf-button>
  </xf-dropdown>
</template>
