<script setup lang="ts">
import { ref } from 'vue'
import { XfSegmented } from 'xfzh-ui-vue'

const value = ref('list')
</script>

<template>
  <xf-segmented
    v-model="value"
    block
    :options="[
      { value: 'list', label: '列表' },
      { value: 'card', label: '卡片' },
      { value: 'table', label: '表格' },
    ]"
  />
</template>
