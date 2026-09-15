<script setup lang="ts">
import { XButton, XSpace, message } from 'xfzh-ui-vue'
</script>

<template>
  <x-space>
    <x-button type="primary" @click="message.success({ content: '可手动关闭，仍会在 3 秒后消失', closable: true })">
      可关闭
    </x-button>
    <x-button @click="message.info({ content: '不会自动关闭，需手动关闭', duration: 0 })">
      不自动关闭
    </x-button>
  </x-space>
</template>
