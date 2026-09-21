<script setup lang="ts">
import { XfPagination, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-pagination :total="500" show-quick-jumper />
    <xf-pagination :total="80" :show-total="false" :show-size-changer="false" show-quick-jumper />
  </xf-space>
</template>
