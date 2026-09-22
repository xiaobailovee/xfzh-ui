<script setup lang="ts">
import { ref } from 'vue'
import { XfContent, XfHeader, XfLayout, XfMenu, XfSider } from 'xfzh-ui-vue'
import { menuItems } from './items'

const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-layout-stage">
    <xf-layout fill>
      <xf-sider collapsible>
        <xf-menu v-model:selected-keys="selectedKeys" :items="menuItems" :default-open-keys="['notes']" />
      </xf-sider>
      <xf-layout>
        <xf-header>侧栏菜单</xf-header>
        <xf-content>
          <p class="doc-layout-mark">放入侧栏后，菜单自动继承收起状态与配色。条目均可点选，含子级展开。</p>
        </xf-content>
      </xf-layout>
    </xf-layout>
  </div>
</template>
