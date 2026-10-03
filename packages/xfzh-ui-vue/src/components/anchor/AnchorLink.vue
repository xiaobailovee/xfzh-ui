<script setup lang="ts">
import { computed, inject, type Ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import type { XfAnchorLinkData } from './anchor'

defineOptions({ name: 'XfAnchorLink' })

const props = defineProps<{
  href: string
  title?: string
  items?: XfAnchorLinkData[]
}>()

const ns = useNamespace('anchor-link')
const current = inject<Ref<string>>('xf-anchor-current')
const select = inject<(href: string, event?: MouseEvent) => void>('xf-anchor-select', () => undefined)
const active = computed(() => current?.value === props.href)

function onClick(event: MouseEvent) {
  event.preventDefault()
  select(props.href, event)
}
</script>

<template>
  <div :class="[ns.b(), ns.is('active', active)]">
    <a :class="ns.e('title')" :href="href" @click="onClick">{{ title ?? href }}</a>
    <div v-if="items?.length" :class="ns.e('children')">
      <xf-anchor-link v-for="item in items" :key="item.href" :href="item.href" :title="item.title" :items="item.children" />
    </div>
  </div>
</template>
