<script setup lang="ts">
import { XfButton, XfDropdown, XfSpace } from 'xfzh-ui-vue'

const items = [
  { key: 'a', label: '编辑' },
  { key: 'b', label: '复制' },
  { key: 'c', label: '删除', danger: true },
]
</script>

<template>
  <xf-space>
    <xf-dropdown trigger="hover" :items="items">
      <xf-button>悬停</xf-button>
    </xf-dropdown>
    <xf-dropdown trigger="click" :items="items">
      <xf-button>点击</xf-button>
    </xf-dropdown>
    <xf-dropdown trigger="contextmenu" :items="items">
      <xf-button>右键</xf-button>
    </xf-dropdown>
  </xf-space>
</template>
