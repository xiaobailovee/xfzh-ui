<script setup lang="ts">
import { XfPagination, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-pagination :total="95" :show-total="false" />
    <xf-pagination :total="95" :show-size-changer="false" />
  </xf-space>
</template>
