<script setup lang="ts">
import { ref } from 'vue'
import { XfInput, XfSpace } from 'xfzh-ui-vue'
const site = ref('xfzh')
const keyword = ref('')
</script>
<template>
  <xf-space direction="vertical">
    <xf-input v-model="site" prefix-icon="search">
      <template #append>.dev</template>
    </xf-input>
    <xf-input v-model="keyword" placeholder="搜索">
      <template #prepend>https://</template>
    </xf-input>
  </xf-space>
</template>
