<script setup lang="ts">
import { ref } from 'vue'
import { XfContent, XfHeader, XfLayout, XfMenu, XfSider } from 'xfzh-ui-vue'
import { layoutNavItems, layoutNavLabels } from './nav'

const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-layout-stage">
    <xf-layout fill>
      <xf-sider collapsible overlay>
        <xf-menu v-model:selected-keys="selectedKeys" :items="layoutNavItems" :default-open-keys="['notes']" />
      </xf-sider>
      <xf-layout>
        <xf-header>覆盖式侧栏</xf-header>
        <xf-content>
          <p class="doc-layout-mark">
            侧栏浮于内容之上，不挤占主栏宽度。适合画布、宽表或需要保持主栏尺寸的页面。当前为「{{ layoutNavLabels[selectedKeys[0]] }}」。
          </p>
          <p class="doc-layout-mark">主栏仍按全宽排布，侧栏展开时覆盖在内容上方。</p>
        </xf-content>
      </xf-layout>
    </xf-layout>
  </div>
</template>
