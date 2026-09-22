<script setup lang="ts">
import { ref } from 'vue'
import { XfMenu, XfMenuItem, XfSubMenu } from 'xfzh-ui-vue'

const selectedKeys = ref(['notes-all'])
</script>

<template>
  <div class="doc-menu-inline">
    <xf-menu v-model:selected-keys="selectedKeys" :default-open-keys="['notes']">
      <xf-menu-item index="home" icon="home">首页</xf-menu-item>
      <xf-sub-menu index="notes" icon="book" title="札记">
        <xf-menu-item index="notes-all">全部</xf-menu-item>
        <xf-menu-item index="notes-draft">草稿</xf-menu-item>
      </xf-sub-menu>
      <xf-menu-item index="settings" icon="settings">设置</xf-menu-item>
    </xf-menu>
  </div>
</template>
