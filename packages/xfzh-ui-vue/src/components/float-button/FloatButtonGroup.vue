<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import XfFloatButton from './FloatButton.vue'
import { FLOAT_BUTTON_GROUP_KEY, type XfFloatButtonGroupProps } from './float-button'

defineOptions({ name: 'XfFloatButtonGroup' })

const props = withDefaults(defineProps<XfFloatButtonGroupProps>(), {
  shape: 'circle',
  type: 'default',
  placement: 'top',
  closeIcon: 'close',
  right: 24,
  bottom: 24,
  inline: false,
  // An absent Boolean prop is cast to false, which would make `open` look
  // controlled and lock the group shut. Keep it undefined so internal state wins.
  open: undefined,
})

const emit = defineEmits<{
  'update:open': [open: boolean]
  'open-change': [open: boolean]
}>()

const ns = useNamespace('float-button-group')
const rootRef = ref<HTMLElement | null>(null)
const innerOpen = ref(false)
const open = computed(() => props.open ?? innerOpen.value)

provide(FLOAT_BUTTON_GROUP_KEY, {
  shape: () => props.shape ?? 'circle',
})

const style = computed(() => (props.inline ? undefined : { right: `${props.right}px`, bottom: `${props.bottom}px` }))

function setOpen(next: boolean) {
  if (next === open.value) return
  if (props.open === undefined) innerOpen.value = next
  emit('update:open', next)
  emit('open-change', next)
}

function toggle() {
  setOpen(!open.value)
}

function onEnter() {
  if (props.trigger === 'hover') setOpen(true)
}

function onLeave() {
  if (props.trigger === 'hover') setOpen(false)
}

function onDocumentClick(event: MouseEvent) {
  if (props.trigger !== 'click') return
  const target = event.target
  if (target instanceof Node && rootRef.value?.contains(target)) return
  setOpen(false)
}

function bind() {
  document.removeEventListener('click', onDocumentClick)
  if (props.trigger === 'click') document.addEventListener('click', onDocumentClick)
}

onMounted(bind)
watch(() => props.trigger, bind)
onBeforeUnmount(() => document.removeEventListener('click', onDocumentClick))
</script>

<template>
  <div
    ref="rootRef"
    :class="[
      ns.b(),
      ns.m(shape),
      ns.is('inline', inline),
      ns.is('placement-bottom', placement === 'bottom'),
      ns.is('triggered', Boolean(trigger)),
    ]"
    :style="style"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
  >
    <template v-if="trigger">
      <Transition :name="ns.e('wrap')">
        <div v-show="open" :class="ns.e('wrap')">
          <slot />
        </div>
      </Transition>
      <xf-float-button
        :type="type"
        :shape="shape"
        :tooltip="tooltip"
        :description="description"
        @click="toggle"
      >
        <template #icon>
          <slot v-if="open" name="close-icon">
            <xf-icon :name="closeIcon" :size="20" />
          </slot>
          <slot v-else name="icon">
            <xf-icon :name="icon ?? 'menu'" :size="20" />
          </slot>
        </template>
        <template v-if="$slots.tooltip" #tooltip>
          <slot name="tooltip" />
        </template>
        <template v-if="$slots.description" #description>
          <slot name="description" />
        </template>
      </xf-float-button>
    </template>
    <slot v-else />
  </div>
</template>
