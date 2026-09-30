<script setup lang="ts">
import { ref } from 'vue'
import { XfCollapse, XfCollapseItem, XfTag } from 'xfzh-ui-vue'

const active = ref([1])
</script>

<template>
  <xf-collapse v-model="active">
    <xf-collapse-item :name="1">
      <template #title>
        一致性
        <xf-tag type="primary" size="sm" round>推荐</xf-tag>
      </template>
      与现有设计语言保持一致，降低认知成本。
    </xf-collapse-item>
    <xf-collapse-item :name="2">
      <template #title>
        反馈
        <xf-tag size="sm" round>重要</xf-tag>
      </template>
      控件的状态变化要有清晰可感的反馈。
    </xf-collapse-item>
  </xf-collapse>
</template>
