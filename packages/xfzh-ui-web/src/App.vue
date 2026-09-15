<script setup lang="ts">
import { XConfigProvider } from 'xfzh-ui-vue'
import { useDocTheme } from './theme'

const { theme, setTheme } = useDocTheme()
setTheme(theme.value)
</script>

<template>
  <x-config-provider :theme="theme">
    <router-view />
  </x-config-provider>
</template>
