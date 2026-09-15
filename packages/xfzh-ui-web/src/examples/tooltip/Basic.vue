<script setup lang="ts">
import { XButton, XSpace, XTooltip } from 'xfzh-ui-vue'
</script>

<template>
  <x-space>
    <x-tooltip content="Top 提示文字">
      <x-button>上</x-button>
    </x-tooltip>
    <x-tooltip content="Right 提示文字" placement="right">
      <x-button>右</x-button>
    </x-tooltip>
    <x-tooltip content="Bottom 提示文字" placement="bottom">
      <x-button>下</x-button>
    </x-tooltip>
    <x-tooltip content="Left 提示文字" placement="left">
      <x-button>左</x-button>
    </x-tooltip>
  </x-space>
</template>
