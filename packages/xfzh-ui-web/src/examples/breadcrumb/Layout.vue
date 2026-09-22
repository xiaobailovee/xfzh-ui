<script setup lang="ts">
import { ref } from 'vue'
import { XfBreadcrumb, XfContent, XfHeader, XfLayout, XfMenu, XfNavbar, XfSider } from 'xfzh-ui-vue'

const selectedKeys = ref(['notes-all'])
const items = [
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
]

const crumbs = [
  { key: 'home', label: '首页', href: '#/' },
  { key: 'notes', label: '札记', href: '#/notes' },
  { key: 'all', label: '全部' },
]
</script>

<template>
  <div class="doc-layout-stage">
    <xf-layout fill>
      <xf-header>
        <xf-navbar>
          <template #brand>溪浮札痕</template>
        </xf-navbar>
      </xf-header>
      <xf-layout>
        <xf-sider>
          <xf-menu v-model:selected-keys="selectedKeys" :items="items" :default-open-keys="['notes']" />
        </xf-sider>
        <xf-content>
          <xf-breadcrumb :items="crumbs" />
          <p class="doc-layout-mark">当前路径显示在内容区顶部，便于确认层级。</p>
        </xf-content>
      </xf-layout>
    </xf-layout>
  </div>
</template>
