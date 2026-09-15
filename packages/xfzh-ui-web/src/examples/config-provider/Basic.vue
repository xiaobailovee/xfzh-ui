<script setup lang="ts">
import { ref } from 'vue'
import { XButton, XConfigProvider, XSpace } from 'xfzh-ui-vue'

const size = ref<'sm' | 'md' | 'lg'>('md')
</script>

<template>
  <x-config-provider :size="size">
    <x-space direction="vertical">
      <x-space>
        <x-button size="sm" :type="size === 'sm' ? 'primary' : 'default'" @click="size = 'sm'">
          sm
        </x-button>
        <x-button size="md" :type="size === 'md' ? 'primary' : 'default'" @click="size = 'md'">
          md
        </x-button>
        <x-button size="lg" :type="size === 'lg' ? 'primary' : 'default'" @click="size = 'lg'">
          lg
        </x-button>
      </x-space>
      <x-space>
        <x-button>默认按钮</x-button>
        <x-button type="primary">主要按钮</x-button>
      </x-space>
    </x-space>
  </x-config-provider>
</template>
