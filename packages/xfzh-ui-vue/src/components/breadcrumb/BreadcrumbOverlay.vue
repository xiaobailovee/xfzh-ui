<script setup lang="ts">
import { inject, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'
import { breadcrumbContextKey } from './breadcrumb'

defineOptions({ name: 'XfBreadcrumbOverlay' })

const props = defineProps<{
  visible: boolean
  triggerEl: HTMLElement | null
}>()

const emit = defineEmits<{
  enter: []
  leave: []
}>()

const ns = useNamespace('breadcrumb')
const breadcrumb = inject(breadcrumbContextKey, null)
const { next } = useZIndex()
const popperRef = ref<HTMLElement | null>(null)
const pos = ref({ top: '0px', left: '0px', zIndex: 0 })

function place() {
  const trigger = props.triggerEl
  const popper = popperRef.value
  if (!trigger || !popper) return
  const t = trigger.getBoundingClientRect()
  const gap = 6
  pos.value = {
    top: `${t.bottom + gap + window.scrollY}px`,
    left: `${Math.max(8, t.left + window.scrollX)}px`,
    zIndex: next(),
  }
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
    <div
      v-if="visible"
      ref="popperRef"
      :class="[ns.e('overlay')]"
      :style="pos"
      role="menu"
      @mouseenter="emit('enter')"
      @mouseleave="emit('leave')"
    >
      <slot />
    </div>
  </Teleport>
</template>
