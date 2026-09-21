<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfSwitch, XfTooltip } from 'xfzh-ui-vue'

const disabled = ref(true)
</script>

<template>
  <div class="doc-demo-play">
    <xf-tooltip content="禁用后不再弹出" :disabled="disabled">
      <xf-button>悬停查看</xf-button>
    </xf-tooltip>
    <div class="doc-demo-toolbar">
      <label class="doc-demo-field">
        <span>禁用</span>
        <xf-switch v-model="disabled" />
      </label>
    </div>
  </div>
</template>
