<script setup lang="ts">
import { XButton, XSpace } from 'xfzh-ui-vue'
</script>

<template>
  <x-space>
    <x-button type="primary" icon="search">搜索</x-button>
    <x-button type="primary" loading>加载中</x-button>
    <x-button disabled>禁用按钮</x-button>
    <x-button type="primary" disabled>禁用按钮</x-button>
  </x-space>
</template>
