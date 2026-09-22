<script setup lang="ts">
import { ref } from 'vue'
import { XfMenu } from 'xfzh-ui-vue'
import type { XfMenuItemData } from 'xfzh-ui-vue'

const items: XfMenuItemData[] = [
  { key: 'home', label: '首页', icon: 'home' },
  { key: 'locked', label: '锁定', icon: 'lock', disabled: true },
  { key: 'trash', label: '删除', icon: 'trash', danger: true },
]

const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-menu-inline">
    <xf-menu v-model:selected-keys="selectedKeys" :items="items" />
  </div>
</template>
