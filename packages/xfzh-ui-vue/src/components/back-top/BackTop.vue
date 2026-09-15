<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XIcon from '../icon/Icon.vue'
import type { XBackTopProps } from './back-top'

defineOptions({ name: 'XBackTop' })

const props = withDefaults(defineProps<XBackTopProps>(), {
  visibilityHeight: 200,
  right: 40,
  bottom: 40,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const ns = useNamespace('back-top')
const visible = ref(false)
const container = ref<Window | HTMLElement | null>(null)

const contained = computed(
  () => typeof props.target !== 'undefined' && typeof props.target !== 'string',
)

const style = computed(() => ({
  right: `${props.right}px`,
  bottom: `${props.bottom}px`,
}))

function resolveTarget(): Window | HTMLElement {
  if (typeof document === 'undefined' || !props.target) return window
  if (typeof props.target === 'string') {
    return (document.querySelector(props.target) as HTMLElement | null) ?? window
  }
  return props.target
}

function currentScroll() {
  const el = container.value
  if (!el || el === window) return window.scrollY
  return (el as HTMLElement).scrollTop
}

function onScroll() {
  visible.value = currentScroll() >= props.visibilityHeight
}

function unbind() {
  container.value?.removeEventListener('scroll', onScroll)
  container.value = null
}

function bind() {
  unbind()
  container.value = resolveTarget()
  container.value.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}

function onClick(event: MouseEvent) {
  const el = container.value
  if (el && el !== window) {
    ;(el as HTMLElement).scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  emit('click', event)
}

onMounted(bind)
watch(() => props.target, bind)
onBeforeUnmount(unbind)
</script>

<template>
  <Transition :name="ns.b()">
    <button
      v-if="visible"
      type="button"
      :class="[ns.b(), ns.is('contained', contained)]"
      :style="style"
      aria-label="回到顶部"
      @click="onClick"
    >
      <slot>
        <x-icon name="chevron-up" :size="18" />
      </slot>
    </button>
  </Transition>
</template>
