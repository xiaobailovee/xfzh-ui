<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, provide, watch } from 'vue'
import { configKey, defaultConfig, type XConfig } from '../../composables/useConfig'
import { applyTheme } from '../../composables/useTheme'

defineOptions({ name: 'XConfigProvider' })

const props = withDefaults(defineProps<Partial<XConfig>>(), {
  prefix: defaultConfig.prefix,
  theme: defaultConfig.theme,
  size: defaultConfig.size,
  zIndex: defaultConfig.zIndex,
})

const config = computed<XConfig>(() => ({
  prefix: props.prefix!,
  theme: props.theme!,
  size: props.size!,
  zIndex: props.zIndex!,
}))

provide(configKey, config)

watch(
  () => props.theme,
  (theme) => applyTheme(theme ?? 'system'),
  { immediate: true },
)

let media: MediaQueryList | undefined

function onSchemeChange() {
  if (props.theme === 'system') applyTheme('system')
}

onMounted(() => {
  media = window.matchMedia('(prefers-color-scheme: dark)')
  media.addEventListener('change', onSchemeChange)
})

onBeforeUnmount(() => {
  media?.removeEventListener('change', onSchemeChange)
})
</script>

<template>
  <div class="x-config-provider">
    <slot />
  </div>
</template>
