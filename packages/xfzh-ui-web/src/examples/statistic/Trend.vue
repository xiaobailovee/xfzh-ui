<script setup lang="ts">
import { XfFlex, XfStatistic } from '@xfzh/ui'
</script>

<template>
  <xf-flex :gap="48">
    <xf-statistic title="本周访问" :value="4820" trend="up" trend-text="+12.4%" />
    <xf-statistic title="错误数" :value="36" trend="down" trend-text="-8.1%" />
    <xf-statistic title="活跃用户" :value="128" trend="flat" trend-text="持平" />
  </xf-flex>
</template>
