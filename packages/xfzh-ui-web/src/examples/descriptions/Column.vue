<script setup lang="ts">
import { ref } from 'vue'
import { XfDescriptions, XfDescriptionsItem, XfSlider } from 'xfzh-ui-vue'

const column = ref(3)
</script>

<template>
  <div class="doc-demo-play">
    <xf-descriptions title="栏数" :column="column" bordered>
      <xf-descriptions-item label="字段一">内容一</xf-descriptions-item>
      <xf-descriptions-item label="字段二">内容二</xf-descriptions-item>
      <xf-descriptions-item label="字段三">内容三</xf-descriptions-item>
      <xf-descriptions-item label="字段四">内容四</xf-descriptions-item>
      <xf-descriptions-item label="字段五">内容五</xf-descriptions-item>
      <xf-descriptions-item label="字段六">内容六</xf-descriptions-item>
    </xf-descriptions>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">每行列数 {{ column }}</span>
      <xf-slider v-model="column" :min="1" :max="4" />
    </div>
  </div>
</template>
