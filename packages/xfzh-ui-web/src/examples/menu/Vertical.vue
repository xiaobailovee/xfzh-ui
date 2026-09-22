<script setup lang="ts">
import { ref } from 'vue'
import { XfMenu } from 'xfzh-ui-vue'
import { menuItems } from './items'

const selectedKeys = ref(['home'])
</script>

<template>
  <div class="doc-menu-inline">
    <xf-menu v-model:selected-keys="selectedKeys" mode="vertical" :items="menuItems" />
  </div>
</template>
