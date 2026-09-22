<script setup lang="ts">
import { XfContent, XfFooter, XfHeader, XfLayout } from 'xfzh-ui-vue'
</script>

<template>
  <div class="doc-layout-stage">
    <xf-layout fill>
      <xf-header>页头</xf-header>
      <xf-content>
        <p class="doc-layout-mark">内容区。含页头或页脚时，容器自动纵向排列。</p>
      </xf-content>
      <xf-footer>页脚</xf-footer>
    </xf-layout>
  </div>
</template>
