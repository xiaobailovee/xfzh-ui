<script setup lang="ts">
import { XButton, XSpace } from 'xfzh-ui-vue'
</script>

<template>
  <x-space direction="vertical">
    <x-space>
      <x-button>按钮</x-button>
      <x-button type="primary">主要按钮</x-button>
    </x-space>
    <x-space direction="vertical" :size="12">
      <x-button block>按钮一</x-button>
      <x-button block type="primary">按钮二</x-button>
    </x-space>
  </x-space>
</template>
