<script setup lang="ts">
import { ref } from 'vue'
import { XfLayout, XfMenu, XfSider } from 'xfzh-ui-vue'
import { menuItems } from './items'

const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-layout-pair">
    <div class="doc-layout-stage">
      <xf-layout fill>
        <xf-sider theme="light">
          <xf-menu v-model:selected-keys="selectedKeys" :items="menuItems" :default-open-keys="['notes']" />
        </xf-sider>
      </xf-layout>
    </div>
    <div class="doc-layout-stage">
      <xf-layout fill>
        <xf-sider theme="dark">
          <xf-menu v-model:selected-keys="selectedKeys" :items="menuItems" :default-open-keys="['notes']" />
        </xf-sider>
      </xf-layout>
    </div>
  </div>
</template>
