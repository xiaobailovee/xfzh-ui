<script setup lang="ts">
import { computed, inject, nextTick, onBeforeUnmount, provide, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import MenuPopup from './MenuPopup.vue'
import { menuContextKey, menuLevelKey, menuParentKey, type XfSubMenuProps } from './menu'

defineOptions({ name: 'XfSubMenu' })

const props = withDefaults(defineProps<XfSubMenuProps>(), {
  disabled: false,
})

const menu = inject(menuContextKey)!
if (!menu) throw new Error('XfSubMenu 需要放在 XfMenu 内')

const parent = inject(menuParentKey, null)
const level = inject(menuLevelKey, computed(() => 0))
menu.registerParent(props.index, parent?.value ?? null)

const self = ref(props.index)
const popup = computed(() => menu.popup.value)
provide(menuParentKey, self)
provide(
  menuLevelKey,
  computed(() => (popup.value ? 0 : level.value + 1)),
)

const ns = useNamespace('menu')
const triggerRef = ref<HTMLElement | null>(null)
const open = computed(() => menu.isOpen(props.index))
const hover = computed(() => menu.trigger.value === 'hover')
const childSelected = computed(() =>
  menu.selectedKeys.value.some((key) => key !== props.index && menu.pathOf(key).includes(props.index)),
)
let leaveTimer: number | undefined

const classes = computed(() => [
  ns.e('submenu'),
  ns.is('open', open.value),
  ns.is('disabled', props.disabled),
  ns.is('popup', popup.value),
  ns.is('selected', childSelected.value),
])

const titleClass = computed(() => [
  ns.e('item'),
  ns.e('submenu-title'),
  ns.is('open', open.value),
  ns.is('disabled', props.disabled),
  ns.is('selected', childSelected.value),
])

const titleStyle = computed(() => ({
  '--xf-menu-level': String(level.value),
}))

const arrow = computed(() => {
  if (popup.value) {
    return menu.mode.value === 'horizontal' && level.value === 0 ? 'chevron-down' : 'chevron-right'
  }
  return 'chevron-down'
})

const popupPlacement = computed(() => {
  if (menu.mode.value === 'horizontal' && level.value === 0) return 'bottom' as const
  return 'right' as const
})

const tooltip = computed(() => {
  if (!menu.collapse.value) return undefined
  return props.title || undefined
})

function clearLeave() {
  window.clearTimeout(leaveTimer)
}

function openSelf() {
  if (props.disabled) return
  menu.setOpen(props.index, true)
}

function closeSelf() {
  menu.setOpen(props.index, false)
}

function onTitleClick(event: MouseEvent) {
  if (props.disabled) {
    event.preventDefault()
    return
  }
  if (popup.value && hover.value) return
  menu.toggleOpen(props.index)
}

function onEnter() {
  if (!popup.value || !hover.value || props.disabled) return
  clearLeave()
  openSelf()
}

function onLeave() {
  if (!popup.value || !hover.value) return
  clearLeave()
  leaveTimer = window.setTimeout(() => closeSelf(), 120)
}

async function onPopupEnter() {
  if (!popup.value || !hover.value) return
  clearLeave()
  await nextTick()
  openSelf()
}

onBeforeUnmount(() => clearLeave())
</script>

<template>
  <div
    :class="classes"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
  >
    <button
      ref="triggerRef"
      :class="titleClass"
      :style="titleStyle"
      type="button"
      :disabled="disabled"
      :title="tooltip"
      role="menuitem"
      :aria-haspopup="popup ? 'menu' : undefined"
      :aria-expanded="open"
      :aria-disabled="disabled || undefined"
      @click="onTitleClick"
    >
      <xf-icon v-if="icon" :class="ns.e('icon')" :name="icon" :size="16" />
      <span :class="ns.e('label')">
        <slot name="title">{{ title }}</slot>
      </span>
      <xf-icon :class="ns.e('arrow')" :name="arrow" :size="14" />
    </button>
    <div v-if="!popup" :class="ns.e('submenu-list')">
      <div :class="ns.e('submenu-inner')">
        <div :class="ns.e('submenu-body')">
          <slot />
        </div>
      </div>
    </div>
    <menu-popup
      v-else
      :visible="open"
      :trigger-el="triggerRef"
      :placement="popupPlacement"
      :dark="menu.theme.value === 'dark'"
      @enter="onPopupEnter"
      @leave="onLeave"
    >
      <slot />
    </menu-popup>
  </div>
</template>
