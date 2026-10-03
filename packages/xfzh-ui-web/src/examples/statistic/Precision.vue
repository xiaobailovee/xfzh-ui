<script setup lang="ts">
import { ref } from 'vue'
import { XfSlider, XfStatistic } from 'xfzh-ui-vue'

const precision = ref(2)
</script>

<template>
  <div class="doc-demo-play">
    <xf-statistic title="成交金额" :value="12893.456" :precision="precision" suffix="元" />
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">小数位 {{ precision }}</span>
      <xf-slider v-model="precision" :min="0" :max="4" />
    </div>
  </div>
</template>
