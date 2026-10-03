<script setup lang="ts">
import { useNamespace } from '../../composables/useNamespace'
import type { XfDropdownItemData, XfDropdownMenuProps } from './dropdown'
import XfDropdownItem from './DropdownItem.vue'

defineOptions({ name: 'XfDropdownMenu' })

withDefaults(defineProps<XfDropdownMenuProps>(), {
  items: () => [],
})

const ns = useNamespace('dropdown-menu')

function isDivider(item: XfDropdownItemData) {
  return item.type === 'divider' || item.divided
}

function isGroup(item: XfDropdownItemData) {
  return item.type === 'group'
}
</script>

<template>
  <ul :class="ns.b()" role="none">
    <template v-if="items.length">
      <template v-for="(item, index) in items" :key="item.key ?? index">
        <li v-if="isDivider(item)" :class="ns.e('divider')" role="separator" />
        <li v-else-if="isGroup(item)" :class="ns.e('group')" role="none">
          <div :class="ns.e('group-title')">{{ item.label }}</div>
          <xf-dropdown-menu v-if="item.children?.length" :items="item.children" />
        </li>
        <xf-dropdown-item
          v-else
          :command="item.key"
          :icon="item.icon"
          :disabled="item.disabled"
          :danger="item.danger"
          :divided="item.divided"
        >
          {{ item.label }}
        </xf-dropdown-item>
      </template>
    </template>
    <slot v-else />
  </ul>
</template>
