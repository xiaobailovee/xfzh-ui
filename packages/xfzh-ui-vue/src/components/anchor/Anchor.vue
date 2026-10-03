<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfAffix from '../affix/Affix.vue'
import {
  flattenLinks,
  hashOf,
  resolveAnchorTarget,
  scrollToHash,
  type XfAnchorLinkData,
  type XfAnchorProps,
} from './anchor'
import XfAnchorLink from './AnchorLink.vue'

defineOptions({ name: 'XfAnchor' })

const props = withDefaults(defineProps<XfAnchorProps>(), {
  offset: 0,
  bounds: 8,
  affix: false,
  direction: 'vertical',
  items: () => [],
})

const emit = defineEmits<{
  change: [href: string]
  click: [href: string, event: MouseEvent]
}>()

const ns = useNamespace('anchor')
const current = ref(props.items[0]?.href ?? '')
const rootRef = ref<HTMLElement | null>(null)
const ink = ref({ top: '8px', height: '16px', left: '8px', width: '16px', opacity: '0' })
let container: HTMLElement | Window = typeof window === 'undefined' ? (undefined as unknown as Window) : window

function links() {
  return flattenLinks(props.items)
}

function updateInk() {
  const root = rootRef.value
  const active = root?.querySelector<HTMLElement>('.is-active')
  if (!root || !active) {
    ink.value = { ...ink.value, opacity: '0' }
    return
  }
  if (props.direction === 'horizontal') {
    ink.value = {
      top: `${active.offsetHeight - 2}px`,
      left: `${active.offsetLeft}px`,
      width: `${active.offsetWidth}px`,
      height: '2px',
      opacity: '1',
    }
    return
  }
  ink.value = {
    top: `${active.offsetTop + 6}px`,
    left: '0px',
    width: '2px',
    height: `${Math.max(12, active.offsetHeight - 12)}px`,
    opacity: '1',
  }
}

function activate(href: string, silent = false) {
  if (current.value === href) return
  current.value = href
  if (!silent) emit('change', href)
  nextTick(updateInk)
}

function onScroll() {
  const list = links()
  if (!list.length) return
  let next = list[0].href
  for (const item of list) {
    const el = document.getElementById(hashOf(item.href))
    if (!el) continue
    const top =
      container === window
        ? el.getBoundingClientRect().top
        : el.getBoundingClientRect().top - (container as HTMLElement).getBoundingClientRect().top
    if (top - props.offset <= props.bounds) next = item.href
  }
  activate(next, true)
}

function select(href: string, event?: MouseEvent) {
  if (event) emit('click', href, event)
  activate(href)
  scrollToHash(hashOf(href), container, props.offset)
}

function bind() {
  container?.removeEventListener('scroll', onScroll)
  container = resolveAnchorTarget(props.target)
  container.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  nextTick(updateInk)
}

onMounted(bind)
watch(
  () => [props.target, props.offset, props.items],
  () => bind(),
  { deep: true },
)
onBeforeUnmount(() => container?.removeEventListener('scroll', onScroll))

provide('xf-anchor-current', current)
provide('xf-anchor-select', select)

const classes = computed(() => [ns.b(), ns.m(props.direction)])

function renderItems(items: XfAnchorLinkData[]) {
  return items
}
</script>

<template>
  <component :is="affix ? XfAffix : 'div'" v-bind="affix ? { offsetTop: offset, target } : {}">
    <div ref="rootRef" :class="classes">
      <span :class="ns.e('ink')" :style="ink" aria-hidden="true" />
      <template v-if="items.length">
        <xf-anchor-link
          v-for="item in renderItems(items)"
          :key="item.href"
          :href="item.href"
          :title="item.title"
          :items="item.children"
        />
      </template>
      <slot v-else />
    </div>
  </component>
</template>
