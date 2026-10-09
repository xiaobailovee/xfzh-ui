<script setup lang="ts">
import { XfButton, XfFlex } from 'xfzh-ui-vue'

const modes = ['start', 'center', 'end', 'space-between', 'space-around', 'space-evenly'] as const
</script>

<template>
  <xf-flex vertical :gap="12">
    <div v-for="mode in modes" :key="mode" class="doc-flex-caption">
      <span>{{ mode }}</span>
      <xf-flex :justify="mode" :gap="12" class="doc-flex-lane">
        <xf-button size="sm">对齐</xf-button>
        <xf-button size="sm" type="primary">主轴</xf-button>
        <xf-button size="sm" type="primary" plain>分布</xf-button>
      </xf-flex>
    </div>
  </xf-flex>
</template>
