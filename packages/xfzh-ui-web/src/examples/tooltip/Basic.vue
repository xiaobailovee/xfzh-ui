<script setup lang="ts">
import { XfButton, XfSpace, XfTooltip } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space>
    <xf-tooltip content="Top 提示文字">
      <xf-button>上</xf-button>
    </xf-tooltip>
    <xf-tooltip content="Right 提示文字" placement="right">
      <xf-button>右</xf-button>
    </xf-tooltip>
    <xf-tooltip content="Bottom 提示文字" placement="bottom">
      <xf-button>下</xf-button>
    </xf-tooltip>
    <xf-tooltip content="Left 提示文字" placement="left">
      <xf-button>左</xf-button>
    </xf-tooltip>
  </xf-space>
</template>
