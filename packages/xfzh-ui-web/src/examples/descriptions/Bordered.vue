<script setup lang="ts">
import { XfDescriptions, XfTag } from 'xfzh-ui-vue'
</script>

<template>
  <xf-descriptions
    title="订单信息"
    extra="2026-10-03"
    bordered
    :column="3"
    :items="[
      { label: '单号', value: 'XF-20261003-001' },
      { label: '状态', value: '已发货' },
      { label: '金额', value: '128.00 元' },
      { label: '收货人', value: '林风' },
      { label: '电话', value: '138 0000 0000' },
      { label: '物流', value: '顺丰速运' },
      { label: '地址', value: '杭州市余杭区文一西路', span: 3 },
    ]"
  >
    <template #extra>
      <xf-tag type="success" size="sm">已发货</xf-tag>
    </template>
  </xf-descriptions>
</template>
