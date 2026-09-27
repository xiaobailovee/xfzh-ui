<script setup lang="ts">
import { ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'

defineOptions({ name: 'XfTag' })

const props = withDefaults(
  defineProps<{
    type?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
    size?: 'sm' | 'md' | 'lg'
    closable?: boolean
    plain?: boolean
    round?: boolean
    disabled?: boolean
  }>(),
  { type: 'default', size: 'md' },
)

const emit = defineEmits<{
  close: [event: MouseEvent]
  click: [event: MouseEvent]
}>()

const ns = useNamespace('tag')
const closed = ref(false)

function onClose(event: MouseEvent) {
  event.stopPropagation()
  closed.value = true
  emit('close', event)
}
</script>

<template>
  <span
    v-if="!closed"
    :class="[
      ns.b(),
      ns.m(type),
      ns.m(size),
      ns.is('plain', plain),
      ns.is('round', round),
      ns.is('disabled', disabled),
    ]"
    @click="emit('click', $event)"
  >
    <slot />
    <button v-if="closable" type="button" :class="ns.e('close')" aria-label="关闭" @click="onClose">
      <xf-icon name="close" :size="12" />
    </button>
  </span>
</template>
