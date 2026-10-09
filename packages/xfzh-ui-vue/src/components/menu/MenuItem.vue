<script setup lang="ts">
import { computed, inject, onBeforeUnmount } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { menuContextKey, menuLevelKey, menuParentKey, type XfMenuItemProps } from './menu'

defineOptions({ name: 'XfMenuItem' })

const props = withDefaults(defineProps<XfMenuItemProps>(), {
  disabled: false,
  danger: false,
})

const menu = inject(menuContextKey)!
if (!menu) throw new Error('XfMenuItem 需要放在 XfMenu 内')

const parent = inject(menuParentKey, null)
const level = inject(menuLevelKey, computed(() => 0))
menu.registerParent(props.index, parent?.value ?? null)

const ns = useNamespace('menu')
const selected = computed(() => menu.isSelected(props.index))
const tag = computed(() => (props.href ? 'a' : 'button'))

const classes = computed(() => [
  ns.e('item'),
  ns.is('selected', selected.value),
  ns.is('disabled', props.disabled),
  ns.is('danger', props.danger),
])

const style = computed(() => ({
  '--xf-menu-level': String(level.value),
}))

const tooltip = computed(() => {
  if (!menu.collapse.value) return undefined
  return props.title || undefined
})

function onClick(event: Event) {
  if (props.disabled) {
    event.preventDefault()
    event.stopPropagation()
    return
  }
  menu.select(props.index, event)
}

onBeforeUnmount(() => {
  /* parent map can keep stale keys; harmless */
})
</script>

<template>
  <component
    :is="tag"
    :class="classes"
    :style="style"
    :href="href"
    :target="target"
    :type="href ? undefined : 'button'"
    :disabled="href ? undefined : disabled"
    :title="tooltip"
    role="menuitem"
    :aria-disabled="disabled || undefined"
    :aria-current="selected ? 'page' : undefined"
    @click="onClick"
  >
    <xf-icon v-if="icon" :class="ns.e('icon')" :name="icon" :size="16" />
    <span :class="ns.e('label')">
      <slot />
    </span>
  </component>
</template>
