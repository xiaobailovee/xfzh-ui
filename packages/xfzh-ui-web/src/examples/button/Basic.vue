<script setup lang="ts">
import { XButton, XSpace } from 'xfzh-ui-vue'
</script>

<template>
  <x-space>
    <x-button>默认按钮</x-button>
    <x-button type="primary">主要按钮</x-button>
    <x-button type="primary" plain>朴素按钮</x-button>
    <x-button dashed>虚线按钮</x-button>
    <x-button text>文字按钮</x-button>
  </x-space>
</template>
