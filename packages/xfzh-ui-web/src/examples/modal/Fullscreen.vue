<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal } from 'xfzh-ui-vue'

const open = ref(false)
</script>

<template>
  <xf-button type="primary" @click="open = true">全屏打开</xf-button>
  <xf-modal v-model="open" title="全屏阅读" fullscreen>
    全屏时铺满视口，不再受宽度和距顶影响。
  </xf-modal>
</template>
