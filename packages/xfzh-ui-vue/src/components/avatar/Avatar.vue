<script setup lang="ts">
import { computed, inject, nextTick, onMounted, ref, useSlots, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { AVATAR_GROUP_KEY, type XfAvatarFit, type XfAvatarShape, type XfAvatarSize } from './avatar'

defineOptions({ name: 'XfAvatar' })

const props = withDefaults(
  defineProps<{
    src?: string
    icon?: string
    alt?: string
    size?: XfAvatarSize
    shape?: XfAvatarShape
    fit?: XfAvatarFit
    gap?: number
  }>(),
  { fit: 'cover', gap: 4 },
)

const emit = defineEmits<{
  error: [event: Event]
}>()

const ns = useNamespace('avatar')
const slots = useSlots()
const group = inject(AVATAR_GROUP_KEY, null)
const index = group ? group.register() : -1
const failed = ref(false)
const textRef = ref<HTMLElement | null>(null)
const scale = ref(1)

const size = computed(() => props.size ?? group?.size.value ?? 'default')
const shape = computed(() => props.shape ?? group?.shape.value ?? 'circle')
const collapsed = computed(() => {
  const max = group?.max.value
  return max != null && index >= max
})
const showImage = computed(() => Boolean(props.src) && !failed.value)
const showText = computed(() => !showImage.value && Boolean(slots.default))
const iconName = computed(() => (showImage.value || showText.value ? '' : props.icon || 'user'))

const boxStyle = computed(() => {
  if (typeof size.value !== 'number') return undefined
  const px = `${size.value}px`
  return { width: px, height: px, fontSize: `${Math.round(size.value * 0.45)}px` }
})

function onError(event: Event) {
  failed.value = true
  emit('error', event)
}

function fitText() {
  const node = textRef.value
  const parent = node?.parentElement
  if (!node || !parent) return
  const limit = parent.clientWidth - props.gap * 2
  const width = node.scrollWidth
  scale.value = limit > 0 && width > limit ? limit / width : 1
}

watch(
  () => props.src,
  () => {
    failed.value = false
  },
)

watch([showText, size, () => props.gap], () => nextTick(fitText))
onMounted(() => nextTick(fitText))
</script>

<template>
  <span
    v-show="!collapsed"
    :class="[ns.b(), ns.is('sm', size === 'small'), ns.is('lg', size === 'large'), ns.is('square', shape === 'square')]"
    :style="boxStyle"
  >
    <img v-if="showImage" :src="src" :alt="alt ?? ''" :style="{ objectFit: fit }" draggable="false" @error="onError" />
    <span v-else-if="showText" ref="textRef" :class="ns.e('text')" :style="{ transform: `scale(${scale})` }">
      <slot />
    </span>
    <xf-icon v-else :name="iconName" :size="typeof size === 'number' ? Math.round(size * 0.5) : size === 'small' ? 14 : size === 'large' ? 26 : 20" />
  </span>
</template>
