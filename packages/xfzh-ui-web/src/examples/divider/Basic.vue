<script setup lang="ts">
import { XDivider } from 'xfzh-ui-vue'
</script>

<template>
  <div>
    <span>段落</span>
    <x-divider direction="vertical" />
    <span>文本</span>
    <x-divider>标题</x-divider>
    <x-divider dashed content-position="left">左侧标题</x-divider>
  </div>
</template>
