<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useLocale } from '../locale'
import XfIcon from '../icon/Icon.vue'

defineOptions({ name: 'XfEmpty' })

const props = defineProps<{
  description?: string
}>()

const ns = useNamespace('empty')
const { t } = useLocale()
const descriptionText = computed(() => props.description ?? t('empty.description'))
</script>

<template>
  <div :class="ns.b()">
    <div :class="ns.e('icon')">
      <slot name="icon">
        <xf-icon name="inbox" :size="30" />
      </slot>
    </div>
    <p :class="ns.e('description')">
      <slot name="description">{{ descriptionText }}</slot>
    </p>
    <div v-if="$slots.default" :class="ns.e('extra')">
      <slot />
    </div>
  </div>
</template>
