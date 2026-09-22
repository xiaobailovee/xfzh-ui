<script setup lang="ts">
import { XfContent, XfHeader, XfLayout } from 'xfzh-ui-vue'
</script>

<template>
  <div class="doc-layout-stage is-scroll">
    <xf-layout>
      <xf-header sticky>吸顶页头</xf-header>
      <xf-content>
        <p v-for="item in 12" :key="item" class="doc-layout-mark">滚动段落 {{ item }}。页头固定在滚动容器顶部。</p>
      </xf-content>
    </xf-layout>
  </div>
</template>
