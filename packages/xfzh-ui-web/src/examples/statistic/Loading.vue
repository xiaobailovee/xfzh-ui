<script setup lang="ts">
import { ref } from 'vue'
import { XfStatistic, XfSwitch } from 'xfzh-ui-vue'

const loading = ref(true)
</script>

<template>
  <div class="doc-demo-play">
    <xf-statistic title="实时在线" :value="326" :loading="loading" />
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">加载中</span>
      <xf-switch v-model="loading" />
    </div>
  </div>
</template>
