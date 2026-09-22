<script setup lang="ts">
import { ref } from 'vue'
import { XfMenu, XfSwitch } from 'xfzh-ui-vue'
import { menuItems } from './items'

const collapse = ref(false)
const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-demo-play">
    <div class="doc-menu-inline" :class="{ 'is-collapse': collapse }">
      <xf-menu v-model:selected-keys="selectedKeys" :collapse="collapse" :items="menuItems" :default-open-keys="['notes']" />
    </div>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">收起</span>
      <xf-switch v-model="collapse" />
    </div>
  </div>
</template>
