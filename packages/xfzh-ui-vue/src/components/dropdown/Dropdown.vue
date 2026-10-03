<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, provide, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'
import {
  placeDropdown,
  type XfDropdownItemData,
  type XfDropdownProps,
} from './dropdown'
import XfDropdownMenu from './DropdownMenu.vue'

defineOptions({ name: 'XfDropdown' })

const props = withDefaults(defineProps<XfDropdownProps>(), {
  trigger: 'hover',
  placement: 'bottom-start',
  hideOnClick: true,
})

const emit = defineEmits<{
  command: [command: string | number]
  visibleChange: [visible: boolean]
}>()

const ns = useNamespace('dropdown')
const { next } = useZIndex()
const visible = ref(false)
const triggerRef = ref<HTMLElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)
const pos = ref({ top: '0px', left: '0px', zIndex: 0 })
let hoverTimer = 0

function place() {
  const trigger = triggerRef.value
  const menu = menuRef.value
  if (!trigger || !menu) return
  const nextPos = placeDropdown(trigger.getBoundingClientRect(), menu.getBoundingClientRect(), props.placement)
  pos.value = { ...nextPos, zIndex: next() }
}

async function open() {
  if (props.disabled || visible.value) return
  visible.value = true
  emit('visibleChange', true)
  await nextTick()
  place()
}

function close() {
  if (!visible.value) return
  visible.value = false
  emit('visibleChange', false)
}

function select(command: string | number) {
  emit('command', command)
  if (props.hideOnClick) close()
}

function onEnter() {
  if (props.trigger !== 'hover') return
  window.clearTimeout(hoverTimer)
  void open()
}

function onLeave() {
  if (props.trigger !== 'hover') return
  window.clearTimeout(hoverTimer)
  hoverTimer = window.setTimeout(close, 120)
}

function onToggle() {
  if (props.trigger !== 'click') return
  if (visible.value) close()
  else void open()
}

function onContext(event: MouseEvent) {
  if (props.trigger !== 'contextmenu' || props.disabled) return
  event.preventDefault()
  void open()
}

function onDocument(event: Event) {
  if (!visible.value) return
  const target = event.target
  if (!(target instanceof Node)) return
  if (triggerRef.value?.contains(target) || menuRef.value?.contains(target)) return
  close()
}

watch(visible, (value) => {
  if (value) document.addEventListener('pointerdown', onDocument, true)
  else document.removeEventListener('pointerdown', onDocument, true)
})

onBeforeUnmount(() => {
  window.clearTimeout(hoverTimer)
  document.removeEventListener('pointerdown', onDocument, true)
})

provide('xf-dropdown-select', select)

const classes = computed(() => [ns.b(), ns.is('disabled', props.disabled), ns.is('open', visible.value)])
</script>

<template>
  <span
    ref="triggerRef"
    :class="classes"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
    @click="onToggle"
    @contextmenu="onContext"
  >
    <slot />
    <Teleport to="body">
      <Transition :name="ns.e('fade')">
        <div
          v-if="visible"
          ref="menuRef"
          :class="[ns.e('popper'), ns.m(placement)]"
          role="menu"
          :style="pos"
          @mouseenter="onEnter"
          @mouseleave="onLeave"
        >
          <slot name="dropdown">
            <xf-dropdown-menu :items="items" />
          </slot>
        </div>
      </Transition>
    </Teleport>
  </span>
</template>
