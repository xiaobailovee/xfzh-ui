<script setup lang="ts">
import { computed, provide, ref, toRef } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { AVATAR_GROUP_KEY, type XfAvatarShape, type XfAvatarSize } from './avatar'

defineOptions({ name: 'XfAvatarGroup' })

const props = defineProps<{
  max?: number
  size?: XfAvatarSize
  shape?: XfAvatarShape
}>()

const ns = useNamespace('avatar')
const count = ref(0)

provide(AVATAR_GROUP_KEY, {
  max: toRef(props, 'max'),
  size: toRef(props, 'size'),
  shape: toRef(props, 'shape'),
  register: () => count.value++,
})

const extra = computed(() => (props.max != null && count.value > props.max ? count.value - props.max : 0))
const extraStyle = computed(() => {
  if (typeof props.size !== 'number') return undefined
  return {
    width: `${props.size}px`,
    height: `${props.size}px`,
    fontSize: `${Math.round(props.size * 0.36)}px`,
  }
})
</script>

<template>
  <div :class="ns.e('group')">
    <slot />
    <span
      v-if="extra > 0"
      :class="[ns.b(), ns.is('sm', size === 'small'), ns.is('lg', size === 'large'), ns.is('square', shape === 'square'), ns.is('extra')]"
      :style="extraStyle"
    >
      +{{ extra }}
    </span>
  </div>
</template>
