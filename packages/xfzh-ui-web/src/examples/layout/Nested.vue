<script setup lang="ts">
import { ref } from 'vue'
import { XfContent, XfFooter, XfHeader, XfLayout, XfMenu, XfSider } from 'xfzh-ui-vue'
import { layoutNavItems, layoutNavLabels } from './nav'

const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-layout-stage">
    <xf-layout fill>
      <xf-sider>
        <xf-menu v-model:selected-keys="selectedKeys" :items="layoutNavItems" :default-open-keys="['notes']" />
      </xf-sider>
      <xf-layout>
        <xf-header>页头</xf-header>
        <xf-content>
          <p class="doc-layout-mark">侧栏通高，页头与内容在右侧嵌套。当前为「{{ layoutNavLabels[selectedKeys[0]] }}」。</p>
        </xf-content>
        <xf-footer>页脚</xf-footer>
      </xf-layout>
    </xf-layout>
  </div>
</template>
