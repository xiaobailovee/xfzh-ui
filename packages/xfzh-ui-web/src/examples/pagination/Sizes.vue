<script setup lang="ts">
import { XfPagination, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-pagination :total="200" :page-size="10" :page-size-options="[10, 20, 50, 100]" />
    <xf-pagination :total="200" :page-size="15" :page-size-options="[15, 30, 60]" />
  </xf-space>
</template>
