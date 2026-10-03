<script setup lang="ts">
import { XfStatistic } from 'xfzh-ui-vue'
</script>

<template>
  <xf-flex :gap="48">
    <xf-statistic title="今日访问" :value="1280" />
    <xf-statistic title="累计订单" :value="89320" />
    <xf-statistic title="转化率" :value="36.8" :precision="1" suffix="%" />
  </xf-flex>
</template>
