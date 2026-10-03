<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, provide, watch } from 'vue'
import { configKey, defaultConfig, type XfConfig } from '../../composables/useConfig'
import { applyTheme } from '../../composables/useTheme'
import { localeKey, resolveLocale } from '../locale/locale'

defineOptions({ name: 'XfConfigProvider' })

const props = withDefaults(defineProps<Partial<XfConfig>>(), {
  prefix: defaultConfig.prefix,
  theme: defaultConfig.theme,
  size: defaultConfig.size,
  zIndex: defaultConfig.zIndex,
  locale: 'zh-CN',
})

const config = computed<XfConfig>(() => ({
  prefix: props.prefix!,
  theme: props.theme!,
  size: props.size!,
  zIndex: props.zIndex!,
  locale: props.locale,
}))

const locale = computed(() => resolveLocale(props.locale))

provide(configKey, config)
provide(localeKey, locale)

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
  <div class="xf-config-provider">
    <slot />
  </div>
</template>
