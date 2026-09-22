<script setup lang="ts">
import { ref } from 'vue'
import { XfContent, XfHeader, XfLayout, XfMenu, XfSider } from 'xfzh-ui-vue'
import { layoutNavItems, layoutNavLabels } from './nav'

const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-layout-stage">
    <xf-layout fill>
      <xf-sider collapsible>
        <xf-menu v-model:selected-keys="selectedKeys" :items="layoutNavItems" :default-open-keys="['notes']" />
      </xf-sider>
      <xf-layout>
        <xf-header>可折叠侧栏</xf-header>
        <xf-content>
          <p class="doc-layout-mark">
            点击侧栏底部触发器收起或展开。收起后只保留图标，子菜单以浮层展开。当前为「{{ layoutNavLabels[selectedKeys[0]] }}」。
          </p>
        </xf-content>
      </xf-layout>
    </xf-layout>
  </div>
</template>
