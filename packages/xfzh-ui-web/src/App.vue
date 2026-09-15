<script setup lang="ts">
import { XfConfigProvider } from 'xfzh-ui-vue'
import { useDocTheme } from './theme'

const { theme, setTheme } = useDocTheme()
setTheme(theme.value)
</script>

<template>
  <xf-config-provider :theme="theme">
    <router-view />
  </xf-config-provider>
</template>
