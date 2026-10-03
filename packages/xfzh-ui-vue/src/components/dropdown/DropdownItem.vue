<script setup lang="ts">
import { computed, inject } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import type { XfDropdownItemProps } from './dropdown'

defineOptions({ name: 'XfDropdownItem' })

const props = withDefaults(defineProps<XfDropdownItemProps>(), {
  disabled: false,
  divided: false,
  danger: false,
})

const ns = useNamespace('dropdown-item')
const select = inject<(command: string | number) => void>('xf-dropdown-select', () => undefined)

const classes = computed(() => [
  ns.b(),
  ns.is('disabled', props.disabled),
  ns.is('danger', props.danger),
  ns.is('divided', props.divided),
])

function onClick() {
  if (props.disabled) return
  if (props.command != null) select(props.command)
}
</script>

<template>
  <li :class="classes" role="menuitem" :aria-disabled="disabled || undefined" @click="onClick">
    <xf-icon v-if="icon" :name="icon" :size="14" />
    <span :class="ns.e('label')"><slot /></span>
  </li>
</template>
