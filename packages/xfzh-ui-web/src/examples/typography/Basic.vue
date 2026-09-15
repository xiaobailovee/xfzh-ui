<script setup lang="ts">
import { XParagraph, XText, XTitle } from 'xfzh-ui-vue'
</script>

<template>
  <div>
    <x-title :level="3">标题</x-title>
    <x-paragraph>
      这是一段正文。用于展示标题、段落与内联文本的层级关系，可与强调、代码、高亮、删除线等修饰组合使用。
    </x-paragraph>
    <x-text type="primary">主要</x-text>
    <x-text> · </x-text>
    <x-text strong>加粗</x-text>
    <x-text> · </x-text>
    <x-text code>code</x-text>
    <x-text> · </x-text>
    <x-text mark>高亮</x-text>
    <x-text> · </x-text>
    <x-text deleted>删除线</x-text>
  </div>
</template>
