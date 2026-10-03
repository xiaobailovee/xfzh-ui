<script setup lang="ts">
import { XfIcon, XfStatistic } from 'xfzh-ui-vue'
</script>

<template>
  <xf-flex :gap="48">
    <xf-statistic title="账户余额" :value="112893" :precision="2">
      <template #prefix>
        <xf-icon name="wallet" :size="16" />
      </template>
      <template #suffix>元</template>
    </xf-statistic>
    <xf-statistic title="本周增长" :value="12.8" suffix="%" :value-style="{ color: 'var(--xf-color-success)' }">
      <template #prefix>
        <xf-icon name="arrow-up" :size="16" />
      </template>
    </xf-statistic>
  </xf-flex>
</template>
