<script setup lang="ts">
import { ref } from 'vue'
import { XfContent, XfLayout, XfMenu, XfSider } from 'xfzh-ui-vue'
import { layoutNavItems, layoutNavLabels } from './nav'

const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-layout-stage">
    <xf-layout fill>
      <xf-sider>
        <xf-menu v-model:selected-keys="selectedKeys" :items="layoutNavItems" :default-open-keys="['notes']" />
      </xf-sider>
      <xf-content>
        <p class="doc-layout-mark">含侧栏时，容器自动横向排列。当前为「{{ layoutNavLabels[selectedKeys[0]] }}」。</p>
      </xf-content>
    </xf-layout>
  </div>
</template>
