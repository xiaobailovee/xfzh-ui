import { nextTick, onBeforeUnmount, ref } from 'vue'
import { useZIndex } from './useZIndex'

export function usePopper(options?: { matchWidth?: boolean }) {
  const matchWidth = options?.matchWidth !== false
  const visible = ref(false)
  const triggerRef = ref<HTMLElement | null>(null)
  const popperRef = ref<HTMLElement | null>(null)
  const style = ref<Record<string, string | number>>({})
  const { next } = useZIndex()
  let zIndex = 0

  function place() {
    const trigger = triggerRef.value
    if (!trigger) return
    const rect = trigger.getBoundingClientRect()
    style.value = {
      top: `${rect.bottom + window.scrollY + 4}px`,
      left: `${rect.left + window.scrollX}px`,
      zIndex,
      ...(matchWidth ? { minWidth: `${Math.max(rect.width, 160)}px` } : {}),
    }
  }

  async function open() {
    zIndex = next()
    visible.value = true
    await nextTick()
    place()
  }

  function close() {
    visible.value = false
  }

  function toggle() {
    if (visible.value) close()
    else void open()
  }

  function onDoc(event: Event) {
    if (!visible.value) return
    const target = event.target
    if (!(target instanceof Node)) return
    if (triggerRef.value?.contains(target) || popperRef.value?.contains(target)) return
    close()
  }

  function onReflow() {
    if (visible.value) place()
  }

  document.addEventListener('pointerdown', onDoc)
  window.addEventListener('resize', onReflow)
  window.addEventListener('scroll', onReflow, true)

  onBeforeUnmount(() => {
    document.removeEventListener('pointerdown', onDoc)
    window.removeEventListener('resize', onReflow)
    window.removeEventListener('scroll', onReflow, true)
  })

  return { visible, triggerRef, popperRef, style, open, close, toggle, place }
}
