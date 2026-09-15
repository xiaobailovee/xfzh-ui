<script setup lang="ts">
import { XfButton, XfSpace, XfTooltip } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space>
    <xf-tooltip content="溪蓝印在按钮上">
      <xf-button>上</xf-button>
    </xf-tooltip>
    <xf-tooltip content="从右侧浮出" placement="right">
      <xf-button>右</xf-button>
    </xf-tooltip>
    <xf-tooltip content="从下方浮出" placement="bottom">
      <xf-button>下</xf-button>
    </xf-tooltip>
    <xf-tooltip content="从左侧浮出" placement="left">
      <xf-button>左</xf-button>
    </xf-tooltip>
  </xf-space>
</template>
