<script setup lang="ts">
import { XButton, XSpace, message } from 'xfzh-ui-vue'
</script>

<template>
  <x-space>
    <x-button type="primary" @click="message.success('这是一条成功消息')">成功</x-button>
    <x-button @click="message.info('这是一条消息提示')">信息</x-button>
    <x-button type="warning" @click="message.warning('这是一条警告消息')">警告</x-button>
    <x-button type="danger" @click="message.danger('这是一条错误消息')">错误</x-button>
  </x-space>
</template>
