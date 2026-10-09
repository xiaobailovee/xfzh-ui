<script setup lang="ts">
import { XfButton, XfFlex } from 'xfzh-ui-vue'

const modes = ['start', 'center', 'end', 'stretch', 'baseline'] as const
</script>

<template>
  <xf-flex vertical :gap="12">
    <div v-for="mode in modes" :key="mode" class="doc-flex-caption">
      <span>{{ mode }}</span>
      <xf-flex :align="mode" :gap="12" class="doc-flex-lane doc-flex-lane--tall">
        <xf-button size="sm">短按钮</xf-button>
        <xf-button>交叉轴对齐</xf-button>
        <xf-button size="lg" type="primary">高大按钮</xf-button>
      </xf-flex>
    </div>
  </xf-flex>
</template>
