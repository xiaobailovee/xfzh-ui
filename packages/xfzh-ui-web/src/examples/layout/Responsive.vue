<script setup lang="ts">
import { ref } from 'vue'
import { XfContent, XfHeader, XfLayout, XfMenu, XfSider } from 'xfzh-ui-vue'
import { layoutNavItems, layoutNavLabels } from './nav'

const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-layout-stage">
    <xf-layout fill>
      <xf-sider collapsible breakpoint="lg" :collapsed-width="0">
        <xf-menu v-model:selected-keys="selectedKeys" :items="layoutNavItems" :default-open-keys="['notes']" />
      </xf-sider>
      <xf-layout>
        <xf-header>响应式</xf-header>
        <xf-content>
          <p class="doc-layout-mark">视口小于 lg 时侧栏收至 0，边缘出现展开按钮。当前为「{{ layoutNavLabels[selectedKeys[0]] }}」。</p>
        </xf-content>
      </xf-layout>
    </xf-layout>
  </div>
</template>
