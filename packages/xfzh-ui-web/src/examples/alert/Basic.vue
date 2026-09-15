<script setup lang="ts">
import { XAlert, XSpace } from 'xfzh-ui-vue'
</script>

<template>
  <x-space direction="vertical" style="width: 100%">
    <x-alert type="info" title="消息提示" closable>这是一条消息提示。</x-alert>
    <x-alert type="success" title="成功提示">这是一条成功提示。</x-alert>
    <x-alert type="warning" title="警告提示">这是一条警告提示。</x-alert>
    <x-alert type="danger" title="错误提示">这是一条错误提示。</x-alert>
  </x-space>
</template>
