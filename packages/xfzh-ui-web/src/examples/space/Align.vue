<script setup lang="ts">
import { XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-space align="start">
      <xf-button size="sm">start</xf-button>
      <xf-button>中</xf-button>
      <xf-button size="lg" type="primary">大</xf-button>
    </xf-space>
    <xf-space align="center">
      <xf-button size="sm">center</xf-button>
      <xf-button>中</xf-button>
      <xf-button size="lg" type="primary">大</xf-button>
    </xf-space>
    <xf-space align="end">
      <xf-button size="sm">end</xf-button>
      <xf-button>中</xf-button>
      <xf-button size="lg" type="primary">大</xf-button>
    </xf-space>
    <xf-space align="baseline">
      <xf-button size="sm">baseline</xf-button>
      <xf-button>中</xf-button>
      <xf-button size="lg" type="primary">大</xf-button>
    </xf-space>
  </xf-space>
</template>
