<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { isNearBottom, toCssHeight, type XfInfiniteScrollProps } from './infinite-scroll'

defineOptions({ name: 'XfInfiniteScroll' })

const props = withDefaults(defineProps<XfInfiniteScrollProps>(), {
  loading: false,
  finished: false,
  threshold: 80,
  error: undefined,
  height: undefined,
  loadingText: '加载中…',
  finishedText: '没有更多了',
  errorText: '加载失败，点击重试',
  target: undefined,
})

const emit = defineEmits<{
  'load-more': []
  retry: []
}>()

const ns = useNamespace('infinite-scroll')
const rootRef = ref<HTMLElement | null>(null)
let externalTarget: HTMLElement | null = null

const rootStyle = computed(() => {
  if (props.target) return {}
  return { height: toCssHeight(props.height) }
})

const scrollable = computed(() => !props.target)

function canLoad(): boolean {
  return !props.loading && !props.finished && !props.error
}

function check() {
  if (!canLoad()) return
  const el = props.target ? externalTarget : rootRef.value
  if (!el) return
  if (isNearBottom(el, props.threshold)) emit('load-more')
}

function onScroll() {
  check()
}

function onRetry() {
  emit('retry')
  emit('load-more')
}

let resizeObserver: ResizeObserver | null = null
let mutationObserver: MutationObserver | null = null

function resolveTarget(): HTMLElement | null {
  if (!props.target) return rootRef.value
  if (typeof props.target === 'string') return document.querySelector<HTMLElement>(props.target)
  return props.target
}

function bind() {
  const el = resolveTarget()
  if (el) el.addEventListener('scroll', onScroll, { passive: true })
}

function unbind() {
  const el = resolveTarget()
  if (el) el.removeEventListener('scroll', onScroll)
}

watch(
  () => props.target,
  () => {
    unbind()
    bind()
  },
)

watch(
  () => [props.loading, props.finished, props.error],
  () => {
    // 数据追加完成后，如果内容仍未撑满容器，继续加载下一页
    if (!props.loading && !props.finished && !props.error) {
      requestAnimationFrame(() => check())
    }
  },
)

onMounted(() => {
  bind()
  if (scrollable.value && rootRef.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => check())
    resizeObserver.observe(rootRef.value)
  }
  if (rootRef.value && typeof MutationObserver !== 'undefined') {
    mutationObserver = new MutationObserver(() => {
      if (!props.loading) check()
    })
    mutationObserver.observe(rootRef.value, { childList: true, subtree: true })
  }
  requestAnimationFrame(() => check())
})

onBeforeUnmount(() => {
  unbind()
  resizeObserver?.disconnect()
  mutationObserver?.disconnect()
})

defineExpose({ check, rootRef })
</script>

<template>
  <div
    ref="rootRef"
    :class="[ns.b(), ns.is('external', Boolean(target))]"
    :style="rootStyle"
  >
    <slot />

    <div :class="ns.e('status')" role="status" aria-live="polite">
      <slot name="status" :loading="loading" :finished="finished" :error="error">
        <span v-if="loading" :class="[ns.e('text'), ns.is('loading', true)]">
          <xf-icon name="loading" :size="15" spin />
          <span>{{ loadingText }}</span>
        </span>
        <button v-else-if="error" type="button" :class="[ns.e('text'), ns.e('retry')]" @click="onRetry">
          <xf-icon name="circle-alert" :size="15" />
          <span>{{ error || errorText }}</span>
          <span :class="ns.e('retry-action')">重试</span>
        </button>
        <span v-else-if="finished" :class="[ns.e('text'), ns.is('finished', true)]">
          <span :class="ns.e('line')" aria-hidden="true" />
          <span>{{ finishedText }}</span>
          <span :class="ns.e('line')" aria-hidden="true" />
        </span>
      </slot>
    </div>
  </div>
</template>
