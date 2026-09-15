<script setup lang="ts">
import { XButton, XSpace } from 'xfzh-ui-vue'
</script>

<template>
  <x-space align="center">
    <x-button size="sm" type="primary">小型按钮</x-button>
    <x-button size="md" type="primary">默认按钮</x-button>
    <x-button size="lg" type="primary">大型按钮</x-button>
    <x-button type="primary" round>圆角按钮</x-button>
    <x-button type="primary" circle icon="plus" />
  </x-space>
</template>
