<script setup lang="ts">
import { ref } from 'vue'
import { XfContent, XfHeader, XfIcon, XfLayout, XfMenu, XfSider } from 'xfzh-ui-vue'
import { layoutNavItems, layoutNavLabels } from './nav'

const collapsed = ref(false)
const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-layout-stage">
    <xf-layout fill>
      <xf-sider v-model:collapsed="collapsed" collapsible :show-trigger="false">
        <xf-menu v-model:selected-keys="selectedKeys" :items="layoutNavItems" :default-open-keys="['notes']" />
      </xf-sider>
      <xf-layout>
        <xf-header>
          <button class="doc-layout-trigger" type="button" @click="collapsed = !collapsed">
            <xf-icon :name="collapsed ? 'expand' : 'collapse'" :size="16" />
          </button>
          自定义触发
        </xf-header>
        <xf-content>
          <p class="doc-layout-mark">隐藏侧栏自带触发器，改由页头按钮控制。当前为「{{ layoutNavLabels[selectedKeys[0]] }}」。</p>
        </xf-content>
      </xf-layout>
    </xf-layout>
  </div>
</template>
