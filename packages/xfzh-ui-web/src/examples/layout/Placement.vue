<script setup lang="ts">
import { ref } from 'vue'
import { XfContent, XfHeader, XfLayout, XfMenu, XfSider } from 'xfzh-ui-vue'
import { layoutNavItems, layoutNavLabels } from './nav'

const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-layout-stage">
    <xf-layout fill>
      <xf-sider collapsible placement="end">
        <xf-menu v-model:selected-keys="selectedKeys" :items="layoutNavItems" :default-open-keys="['notes']" />
      </xf-sider>
      <xf-layout>
        <xf-header>右侧侧栏</xf-header>
        <xf-content>
          <p class="doc-layout-mark">
            placement 为 end 时侧栏在末尾，箭头方向随之翻转。当前为「{{ layoutNavLabels[selectedKeys[0]] }}」。
          </p>
        </xf-content>
      </xf-layout>
    </xf-layout>
  </div>
</template>
