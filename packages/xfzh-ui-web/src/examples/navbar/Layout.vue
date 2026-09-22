<script setup lang="ts">
import { ref } from 'vue'
import { XfContent, XfHeader, XfLayout, XfMenu, XfNavbar, XfSider } from 'xfzh-ui-vue'
import type { XfMenuItemData } from 'xfzh-ui-vue'

const siderItems: XfMenuItemData[] = [
  { key: 'home', label: '首页', icon: 'home' },
  {
    key: 'notes',
    label: '札记',
    icon: 'book',
    children: [
      { key: 'notes-all', label: '全部' },
      { key: 'notes-draft', label: '草稿' },
    ],
  },
  { key: 'settings', label: '设置', icon: 'settings' },
]

const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-layout-stage">
    <xf-layout fill>
      <xf-header>
        <xf-navbar>
          <template #brand>溪浮札痕</template>
          <template #extra>XF</template>
        </xf-navbar>
      </xf-header>
      <xf-layout>
        <xf-sider collapsible>
          <xf-menu v-model:selected-keys="selectedKeys" :items="siderItems" :default-open-keys="['notes']" />
        </xf-sider>
        <xf-content>
          <p class="doc-layout-mark">导航栏放在页头，菜单放在侧栏，结构可直接用于后台或文档站。</p>
        </xf-content>
      </xf-layout>
    </xf-layout>
  </div>
</template>
