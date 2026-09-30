<script setup lang="ts">
import { computed, inject } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { COLLAPSE_KEY, type XfCollapseName } from './collapse'

defineOptions({ name: 'XfCollapseItem' })

const props = withDefaults(
  defineProps<{
    name?: XfCollapseName
    title?: string
    disabled?: boolean
  }>(),
  { disabled: false },
)

const ns = useNamespace('collapse')
const ctx = inject(COLLAPSE_KEY, null)
const autoIndex = ctx ? ctx.register() : 0

const name = computed<XfCollapseName>(() => props.name ?? autoIndex)
const open = computed(() => Boolean(ctx?.active.value.includes(name.value)))

function onHeaderClick() {
  if (props.disabled) return
  ctx?.toggle(name.value)
}
</script>

<template>
  <div :class="[ns.e('item'), ns.is('open', open), ns.is('disabled', disabled)]">
    <button type="button" :class="ns.e('header')" :disabled="disabled" :aria-expanded="open" @click="onHeaderClick">
      <span :class="ns.e('title')">
        <slot name="title">{{ title }}</slot>
      </span>
      <xf-icon name="chevron-down" :size="16" :class="ns.e('arrow')" />
    </button>
    <div :class="[ns.e('wrap'), ns.is('open', open)]">
      <div :class="ns.e('body')">
        <div :class="ns.e('content')">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>
