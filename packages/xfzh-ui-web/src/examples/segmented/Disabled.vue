<script setup lang="ts">
import { ref } from 'vue'
import { XfSegmented } from 'xfzh-ui-vue'

const value = ref('可写')
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-segmented
      v-model="value"
      :options="['可写', { value: '审核中', disabled: true }, '已发布']"
    />
    <xf-segmented v-model="value" disabled :options="['可写', '审核中', '已发布']" />
  </xf-space>
</template>
