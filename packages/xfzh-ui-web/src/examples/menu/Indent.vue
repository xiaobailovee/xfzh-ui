<script setup lang="ts">
import { ref } from 'vue'
import { XfMenu, XfSlider } from 'xfzh-ui-vue'
import { menuItems } from './items'

const indent = ref(20)
const selectedKeys = ref(['notes-all'])
</script>

<template>
  <div class="doc-demo-play">
    <div class="doc-menu-inline">
      <xf-menu
        v-model:selected-keys="selectedKeys"
        :indent="indent"
        :items="menuItems"
        :default-open-keys="['notes']"
      />
    </div>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">缩进 {{ indent }}</span>
      <xf-slider v-model="indent" :min="12" :max="36" />
    </div>
  </div>
</template>
