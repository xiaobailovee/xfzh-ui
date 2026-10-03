<script setup lang="ts">
import { computed, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'
import {
  lockBodyScroll,
  overlayRootStyle,
  unlockBodyScroll,
  type XfOverlayProps,
} from './overlay'

defineOptions({ name: 'XfOverlay' })

const props = withDefaults(defineProps<XfOverlayProps>(), {
  modelValue: false,
  mask: true,
  maskClosable: true,
  lockScroll: true,
  align: 'center',
  teleportTo: 'body',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  click: [event: MouseEvent]
}>()

const ns = useNamespace('overlay')
const { next } = useZIndex()
const layer = computed(() => props.zIndex ?? next())

watch(
  () => Boolean(props.modelValue && props.lockScroll),
  (locked, previous) => {
    if (locked) lockBodyScroll()
    else if (previous) unlockBodyScroll()
  },
  { immediate: true },
)

function onMask(event: MouseEvent) {
  emit('click', event)
  if (props.maskClosable) emit('update:modelValue', false)
}

const classes = computed(() => [
  ns.b(),
  ns.is('top', props.align === 'top'),
  ns.is('maskless', props.mask === false),
])

const style = computed(() => overlayRootStyle(layer.value, props.maskColor))
</script>

<template>
  <Teleport :to="teleportTo">
    <Transition :name="ns.b()">
      <div v-if="modelValue" :class="classes" :style="style">
        <div v-if="mask" :class="ns.e('mask')" @click="onMask" />
        <div :class="ns.e('content')">
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
