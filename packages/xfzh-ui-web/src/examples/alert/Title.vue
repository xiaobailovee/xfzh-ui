<script setup lang="ts">
import { XfAlert } from 'xfzh-ui-vue'
</script>

<template>
  <xf-alert type="success">
    <template #title>自定义标题</template>
    标题可通过 title 插槽替换，正文放在默认插槽。
  </xf-alert>
</template>
