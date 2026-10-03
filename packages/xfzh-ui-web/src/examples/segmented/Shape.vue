<script setup lang="ts">
import { ref } from 'vue'
import { XfSegmented } from 'xfzh-ui-vue'

const value = ref('圆角')
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-segmented v-model="value" shape="round" :options="['圆角', '直角']" />
    <xf-segmented v-model="value" shape="rect" :options="['圆角', '直角']" />
  </xf-space>
</template>
