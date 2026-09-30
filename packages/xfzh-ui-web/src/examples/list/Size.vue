<script setup lang="ts">
import { XfList, XfListItem } from 'xfzh-ui-vue'
</script>

<template>
  <div class="list-sizes">
    <xf-list header="小尺寸" size="sm">
      <xf-list-item>列表内容一</xf-list-item>
      <xf-list-item>列表内容二</xf-list-item>
    </xf-list>
    <xf-list header="中尺寸" size="md">
      <xf-list-item>列表内容一</xf-list-item>
      <xf-list-item>列表内容二</xf-list-item>
    </xf-list>
    <xf-list header="大尺寸" size="lg">
      <xf-list-item>列表内容一</xf-list-item>
      <xf-list-item>列表内容二</xf-list-item>
    </xf-list>
  </div>
</template>

<style scoped>
.list-sizes {
  display: grid;
  gap: 16px;
}
</style>
