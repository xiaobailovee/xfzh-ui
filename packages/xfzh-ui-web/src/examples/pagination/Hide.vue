<script setup lang="ts">
import { XfPagination, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <div>
      <p class="doc-demo-field">仅一页且隐藏</p>
      <xf-pagination :total="8" :page-size="10" hide-on-single-page />
    </div>
    <div>
      <p class="doc-demo-field">仅一页且始终显示</p>
      <xf-pagination :total="8" :page-size="10" />
    </div>
  </xf-space>
</template>
