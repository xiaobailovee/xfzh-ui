<script setup lang="ts">
import { computed, inject, markRaw, onBeforeUnmount, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { panelId, tabId, tabsContextKey, type XfTabPaneProps, type XfTabPaneState } from './tabs'

defineOptions({ name: 'XfTabPane' })

const props = withDefaults(defineProps<XfTabPaneProps>(), {
  disabled: false,
  lazy: false,
  forceRender: false,
})

const ns = useNamespace('tabs')
const ctx = inject(tabsContextKey, null)
const uid = `pane-${Math.random().toString(36).slice(2, 9)}`
const visited = ref(props.forceRender)

const state: XfTabPaneState = {
  id: uid,
  name: computed(() => props.name),
  label: computed(() => props.label ?? props.name),
  icon: computed(() => props.icon),
  disabled: computed(() => props.disabled),
  closable: computed(() => props.closable),
  lazy: computed(() => props.lazy),
  forceRender: computed(() => props.forceRender),
}

ctx?.register(markRaw(state))
onBeforeUnmount(() => ctx?.unregister(uid))

const isActive = computed(() => ctx?.active.value === props.name)

watch(
  isActive,
  (value) => {
    if (value) visited.value = true
  },
  { immediate: true },
)

const mounted = computed(() => {
  if (!ctx) return true
  if (props.forceRender) return true
  if (ctx.destroyOnHide.value) return isActive.value
  if (props.lazy || ctx.lazy.value) return visited.value
  return true
})
</script>

<template>
  <div
    v-if="mounted"
    v-show="isActive"
    :id="panelId(name)"
    :class="[ns.e('panel'), ns.is('active', isActive), ns.is('animated', ctx?.animated.value)]"
    role="tabpanel"
    :aria-labelledby="tabId(name)"
    :aria-hidden="!isActive"
  >
    <slot />
  </div>
</template>
