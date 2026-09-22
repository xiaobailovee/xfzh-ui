<script setup lang="ts">
import { ref } from 'vue'
import { XfContent, XfFooter, XfHeader, XfLayout, XfMenu, XfNavbar, XfSider } from 'xfzh-ui-vue'
import { layoutNavItems, layoutNavLabels } from './nav'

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
        <xf-sider>
          <xf-menu v-model:selected-keys="selectedKeys" :items="layoutNavItems" :default-open-keys="['notes']" />
        </xf-sider>
        <xf-layout>
          <xf-content>
            <p class="doc-layout-mark">页头通栏，侧栏与内容在下方。当前为「{{ layoutNavLabels[selectedKeys[0]] }}」。</p>
          </xf-content>
          <xf-footer>页脚</xf-footer>
        </xf-layout>
      </xf-layout>
    </xf-layout>
  </div>
</template>
