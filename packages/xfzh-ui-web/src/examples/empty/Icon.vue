<script setup lang="ts">
import { XfEmpty, XfIcon } from 'xfzh-ui-vue'
</script>

<template>
  <div style="border: 1px dashed var(--xf-color-border); border-radius: 10px">
    <xf-empty>
      <template #icon>
        <xf-icon name="search" :size="28" />
      </template>
      <template #description>
        没有匹配「<b>溪蓝</b>」的结果
      </template>
    </xf-empty>
  </div>
</template>
