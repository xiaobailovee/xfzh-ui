<script setup lang="ts">
import { XfButton, XfTooltip } from 'xfzh-ui-vue'
</script>

<template>
  <xf-tooltip>
    <xf-button>自定义内容</xf-button>
    <template #content>
      <div>可通过 content 插槽放入多行说明。</div>
    </template>
  </xf-tooltip>
</template>
