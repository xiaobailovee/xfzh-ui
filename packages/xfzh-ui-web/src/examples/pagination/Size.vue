<script setup lang="ts">
import { XfPagination, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-pagination size="sm" :total="95" />
    <xf-pagination size="md" :total="95" />
    <xf-pagination size="lg" :total="95" />
  </xf-space>
</template>
