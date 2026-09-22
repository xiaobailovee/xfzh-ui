<script setup lang="ts">
import { ref } from 'vue'
import { XfContent, XfHeader, XfLayout, XfMenu, XfSider, XfSlider } from 'xfzh-ui-vue'
import { layoutNavItems, layoutNavLabels } from './nav'

const headerHeight = ref(56)
const siderWidth = ref(220)
const collapsedWidth = ref(64)
const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-demo-play">
    <div class="doc-layout-stage">
      <xf-layout fill>
        <xf-sider collapsible :width="siderWidth" :collapsed-width="collapsedWidth">
          <xf-menu v-model:selected-keys="selectedKeys" :items="layoutNavItems" :default-open-keys="['notes']" />
        </xf-sider>
        <xf-layout>
          <xf-header :height="headerHeight">页头 {{ headerHeight }}</xf-header>
          <xf-content>
            <p class="doc-layout-mark">页头高度、侧栏宽度与收起宽度均可配置。当前为「{{ layoutNavLabels[selectedKeys[0]] }}」。</p>
          </xf-content>
        </xf-layout>
      </xf-layout>
    </div>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">页头 {{ headerHeight }}</span>
      <xf-slider v-model="headerHeight" :min="40" :max="96" />
    </div>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">侧栏 {{ siderWidth }}</span>
      <xf-slider v-model="siderWidth" :min="160" :max="320" />
    </div>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">收起 {{ collapsedWidth }}</span>
      <xf-slider v-model="collapsedWidth" :min="0" :max="96" />
    </div>
  </div>
</template>
