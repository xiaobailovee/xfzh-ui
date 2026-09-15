<script setup lang="ts">
import { XLink, XSpace } from 'xfzh-ui-vue'
</script>

<template>
  <x-space>
    <x-link type="primary">主要链接</x-link>
    <x-link type="primary" href="https://github.com" target="_blank" icon="external">外部链接</x-link>
    <x-link disabled>禁用链接</x-link>
    <x-link :underline="true">带下划线</x-link>
  </x-space>
</template>
