<script setup lang="ts">
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { XfConfigProvider } from '@xfzh/ui'
import { useDocTheme } from './theme'
import { applyMeta } from './meta'

const { theme, setTheme } = useDocTheme()
setTheme(theme.value)

// Title, description and canonical are applied synchronously for the current
// route, including on first paint, so the prerender pass captures them.
const route = useRoute()
applyMeta(route)
watch(
  () => route.fullPath,
  () => applyMeta(route),
)
</script>

<template>
  <xf-config-provider :theme="theme">
    <router-view />
  </xf-config-provider>
</template>
