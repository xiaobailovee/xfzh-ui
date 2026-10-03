<script setup lang="ts">
import { ref } from 'vue'
import { XfSegmented } from 'xfzh-ui-vue'

const value = ref('list')
</script>

<template>
  <xf-segmented
    v-model="value"
    :options="[
      { value: 'list', label: '列表', icon: 'list' },
      { value: 'grid', label: '宫格', icon: 'layout-grid' },
      { value: 'align', label: '对齐', icon: 'align-left' },
    ]"
  />
</template>
