<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import type { XfPageHeaderBreadcrumb, XfPageHeaderProps } from './page-header'

defineOptions({ name: 'XfPageHeader' })

const props = withDefaults(defineProps<XfPageHeaderProps>(), {
  title: '',
  subtitle: undefined,
  breadcrumbs: () => [],
  back: false,
  icon: undefined,
  tag: undefined,
  tagType: 'default',
  bordered: true,
  sticky: false,
  size: 'md',
  footer: false,
})

const emit = defineEmits<{
  back: [event: MouseEvent]
  'crumb-click': [crumb: XfPageHeaderBreadcrumb, index: number]
}>()

const ns = useNamespace('page-header')
const hasBreadcrumb = computed(() => props.breadcrumbs.length > 0)

function onBack(event: MouseEvent) {
  emit('back', event)
  if (typeof props.back === 'string' && props.back) {
    window.location.href = props.back
  }
}
</script>

<template>
  <header
    :class="[
      ns.b(),
      ns.m(size),
      ns.is('bordered', bordered),
      ns.is('sticky', sticky),
    ]"
  >
    <div :class="ns.e('main')">
      <div :class="ns.e('leading')">
        <button v-if="back" type="button" :class="ns.e('back')" aria-label="返回" title="返回" @click="onBack">
          <xf-icon name="arrow-left" :size="18" />
        </button>
        <slot name="icon">
          <span v-if="icon" :class="ns.e('icon')">
            <xf-icon :name="icon" :size="20" />
          </span>
        </slot>
        <div :class="ns.e('titles')">
          <nav v-if="hasBreadcrumb || $slots.breadcrumb" :class="ns.e('crumbs')" aria-label="面包屑">
            <slot name="breadcrumb" :crumbs="breadcrumbs">
              <template v-for="(crumb, index) in breadcrumbs" :key="index">
                <a
                  v-if="crumb.to"
                  :class="ns.e('crumb')"
                  :href="crumb.to"
                  @click.prevent="emit('crumb-click', crumb, index)"
                >{{ crumb.label }}</a>
                <span v-else :class="[ns.e('crumb'), ns.is('current', index === breadcrumbs.length - 1)]">{{ crumb.label }}</span>
                <span v-if="index < breadcrumbs.length - 1" :class="ns.e('slash')" aria-hidden="true">/</span>
              </template>
            </slot>
          </nav>
          <div :class="ns.e('heading')">
            <h1 v-if="title || $slots.title" :class="ns.e('title')">
              <slot name="title">{{ title }}</slot>
            </h1>
            <slot name="tag">
              <span v-if="tag" :class="[ns.e('tag'), ns.em('tag', tagType)]">{{ tag }}</span>
            </slot>
          </div>
          <p v-if="subtitle || $slots.subtitle" :class="ns.e('subtitle')">
            <slot name="subtitle">{{ subtitle }}</slot>
          </p>
        </div>
      </div>

      <div v-if="$slots.extra || $slots.default" :class="ns.e('extra')">
        <slot name="extra" />
        <slot />
      </div>
    </div>

    <div v-if="$slots.tabs" :class="ns.e('tabs')">
      <slot name="tabs" />
    </div>

    <div v-if="$slots.extraRow" :class="ns.e('extra-row')">
      <slot name="extraRow" />
    </div>

    <div v-if="footer" :class="ns.e('divider')" />
  </header>
</template>
