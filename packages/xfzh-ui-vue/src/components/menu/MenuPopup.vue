<script setup lang="ts">
import { computed, inject, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'
import { menuContextKey } from './menu'

defineOptions({ name: 'XfMenuPopup' })

const props = defineProps<{
  visible: boolean
  triggerEl: HTMLElement | null
  placement: 'right' | 'bottom'
  dark?: boolean
}>()

const emit = defineEmits<{
  enter: []
  leave: []
}>()

const ns = useNamespace('menu')
const menu = inject(menuContextKey, null)
const { next } = useZIndex()
const popperRef = ref<HTMLElement | null>(null)
const pos = ref({ top: '0px', left: '0px', zIndex: 0 })
const popupStyle = computed(() => ({
  top: pos.value.top,
  left: pos.value.left,
  zIndex: pos.value.zIndex,
  ...menu?.colors.value,
}))

function place(el?: HTMLElement | null) {
  const trigger = props.triggerEl
  const popper = el ?? popperRef.value
  if (!trigger || !popper) return
  const t = trigger.getBoundingClientRect()
  const gap = 4
  let top = 0
  let left = 0
  if (props.placement === 'bottom') {
    top = t.bottom + gap + window.scrollY
    left = t.left + window.scrollX
  } else {
    top = t.top + window.scrollY
    left = t.right + gap + window.scrollX
  }
  pos.value = {
    top: `${Math.max(8, top)}px`,
    left: `${Math.max(8, left)}px`,
    zIndex: pos.value.zIndex || next(),
  }
}

function onBeforeEnter(el: Element) {
  place(el as HTMLElement)
}

watch(
  () => props.visible,
  async (visible) => {
    if (!visible) return
    await nextTick()
    place()
  },
)

function onDoc(event: MouseEvent) {
  if (!props.visible) return
  const target = event.target as Node
  if (props.triggerEl?.contains(target)) return
  if (popperRef.value?.contains(target)) return
  emit('leave')
}

watch(
  () => props.visible,
  (visible) => {
    if (visible) document.addEventListener('mousedown', onDoc, true)
    else document.removeEventListener('mousedown', onDoc, true)
  },
)

onBeforeUnmount(() => document.removeEventListener('mousedown', onDoc, true))
</script>

<template>
  <Teleport to="body">
    <Transition name="xf-menu-popup" @before-enter="onBeforeEnter">
      <div
        v-if="visible"
        ref="popperRef"
        :class="[ns.e('popup'), ns.is(placement), ns.is('dark', dark)]"
        :style="popupStyle"
        role="menu"
        @mouseenter="emit('enter')"
        @mouseleave="emit('leave')"
      >
        <slot />
      </div>
    </Transition>
  </Teleport>
</template>
