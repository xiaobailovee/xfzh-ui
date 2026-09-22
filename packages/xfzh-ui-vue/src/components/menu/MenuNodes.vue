<script setup lang="ts">
import XfMenuDivider from './MenuDivider.vue'
import XfMenuGroup from './MenuGroup.vue'
import XfMenuItem from './MenuItem.vue'
import XfSubMenu from './SubMenu.vue'
import { hasChildren, isDivider, isGroup, type XfMenuItemData } from './menu'

defineOptions({ name: 'XfMenuNodes' })

defineProps<{ items: XfMenuItemData[] }>()
</script>

<template>
  <template v-for="item in items" :key="item.key || item.label">
    <xf-menu-divider v-if="isDivider(item)" />
    <xf-menu-group v-else-if="isGroup(item)" :title="item.label">
      <xf-menu-nodes v-if="item.children?.length" :items="item.children" />
    </xf-menu-group>
    <xf-sub-menu
      v-else-if="hasChildren(item)"
      :index="item.key"
      :icon="item.icon"
      :disabled="item.disabled"
      :title="item.label"
    >
      <xf-menu-nodes :items="item.children ?? []" />
    </xf-sub-menu>
    <xf-menu-item
      v-else
      :index="item.key"
      :icon="item.icon"
      :disabled="item.disabled"
      :danger="item.danger"
      :href="item.href"
      :target="item.target"
      :title="item.title || item.label"
    >
      {{ item.label }}
    </xf-menu-item>
  </template>
</template>
