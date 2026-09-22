<script setup lang="ts">
import { ref } from 'vue'
import { XfContent, XfLayout, XfMenu, XfSider } from 'xfzh-ui-vue'
import { layoutNavItems, layoutNavLabels } from './nav'

const lightKeys = ref(['home'])
const darkKeys = ref(['home'])
</script>

<template>
  <div class="doc-layout-pair">
    <div class="doc-layout-stage">
      <xf-layout fill>
        <xf-sider theme="light">
          <xf-menu v-model:selected-keys="lightKeys" :items="layoutNavItems" :default-open-keys="['notes']" />
        </xf-sider>
        <xf-content>
          <p class="doc-layout-mark">浅色侧栏 · {{ layoutNavLabels[lightKeys[0]] }}</p>
        </xf-content>
      </xf-layout>
    </div>
    <div class="doc-layout-stage">
      <xf-layout fill>
        <xf-sider theme="dark">
          <xf-menu v-model:selected-keys="darkKeys" :items="layoutNavItems" :default-open-keys="['notes']" />
        </xf-sider>
        <xf-content>
          <p class="doc-layout-mark">深色侧栏 · {{ layoutNavLabels[darkKeys[0]] }}</p>
        </xf-content>
      </xf-layout>
    </div>
  </div>
</template>
