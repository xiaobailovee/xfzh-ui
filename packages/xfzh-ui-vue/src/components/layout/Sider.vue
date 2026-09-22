<script setup lang="ts">
import { computed, provide, ref, watch } from 'vue'
import { XF_BREAKPOINTS } from '../grid/grid'
import { useBreakpoint } from '../../composables/useBreakpoint'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  siderContextKey,
  sizeToNumber,
  toCssSize,
  type XfSiderCollapseType,
  type XfSiderProps,
} from './layout'

defineOptions({ name: 'XfSider' })

const props = withDefaults(defineProps<XfSiderProps>(), {
  width: 220,
  collapsedWidth: 64,
  collapsed: undefined,
  defaultCollapsed: false,
  collapsible: false,
  showTrigger: true,
  placement: 'start',
  reverseArrow: false,
  theme: 'light',
  overlay: false,
  tag: 'aside',
})

const emit = defineEmits<{
  'update:collapsed': [value: boolean]
  collapse: [collapsed: boolean, type: XfSiderCollapseType]
  breakpoint: [broken: boolean]
}>()

const ns = useNamespace('sider')
const breakpoint = useBreakpoint()
const uncontrolled = ref(props.defaultCollapsed)
const isCollapsed = computed(() => props.collapsed ?? uncontrolled.value)
const currentWidth = computed(() =>
  isCollapsed.value ? toCssSize(props.collapsedWidth, '64px') : toCssSize(props.width, '220px'),
)

provide(siderContextKey, {
  collapsed: isCollapsed,
  theme: computed(() => props.theme),
  placement: computed(() => props.placement),
})
const zeroWidth = computed(() => isCollapsed.value && sizeToNumber(props.collapsedWidth) === 0)
const showBarTrigger = computed(
  () => props.collapsible && props.showTrigger && !zeroWidth.value,
)
const showZeroTrigger = computed(
  () => props.collapsible && props.showTrigger && zeroWidth.value,
)

const broken = computed(() => {
  if (!props.breakpoint) return false
  return XF_BREAKPOINTS.indexOf(breakpoint.value) < XF_BREAKPOINTS.indexOf(props.breakpoint)
})

watch(
  broken,
  (next, prev) => {
    if (!props.breakpoint) return
    if (prev === undefined) {
      emit('breakpoint', next)
      if (next) setCollapsed(true, 'responsive')
      return
    }
    if (next === prev) return
    emit('breakpoint', next)
    setCollapsed(next, 'responsive')
  },
  { immediate: true },
)

function setCollapsed(next: boolean, type: XfSiderCollapseType) {
  if (isCollapsed.value === next) return
  uncontrolled.value = next
  emit('update:collapsed', next)
  emit('collapse', next, type)
}

function toggle() {
  if (!props.collapsible) return
  setCollapsed(!isCollapsed.value, 'click')
}

const triggerIcon = computed(() => {
  let expand = isCollapsed.value
  if (props.placement === 'end') expand = !expand
  if (props.reverseArrow) expand = !expand
  return expand ? 'chevron-right' : 'chevron-left'
})

const classes = computed(() => [
  ns.b(),
  ns.is('collapsed', isCollapsed.value),
  ns.is('end', props.placement === 'end'),
  ns.is('dark', props.theme === 'dark'),
  ns.is('overlay', props.overlay),
  ns.is('zero', zeroWidth.value),
])

const style = computed(() => ({
  '--xf-sider-width': currentWidth.value,
}))
</script>

<template>
  <component :is="tag" :class="classes" :style="style">
    <div :class="ns.e('body')">
      <slot :collapsed="isCollapsed" />
    </div>
    <div
      v-if="showBarTrigger"
      :class="ns.e('trigger')"
      role="button"
      tabindex="0"
      :aria-expanded="!isCollapsed"
      :aria-label="isCollapsed ? '展开侧栏' : '收起侧栏'"
      @click="toggle"
      @keydown.enter.prevent="toggle"
      @keydown.space.prevent="toggle"
    >
      <slot name="trigger" :collapsed="isCollapsed">
        <xf-icon :name="triggerIcon" :size="16" />
      </slot>
    </div>
    <button
      v-if="showZeroTrigger"
      type="button"
      :class="ns.e('zero-trigger')"
      :style="zeroWidthTriggerStyle"
      :aria-expanded="!isCollapsed"
      :aria-label="isCollapsed ? '展开侧栏' : '收起侧栏'"
      @click="toggle"
    >
      <slot name="trigger" :collapsed="isCollapsed">
        <xf-icon :name="triggerIcon" :size="16" />
      </slot>
    </button>
  </component>
</template>
