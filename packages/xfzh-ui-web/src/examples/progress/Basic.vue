<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfProgress, XfSpace } from 'xfzh-ui-vue'

const percent = ref(60)

function add() {
  percent.value = Math.min(100, percent.value + 20)
}

function reset() {
  percent.value = 0
}
</script>

<template>
  <xf-space>
    <xf-button type="primary" @click="add">前进 20</xf-button>
    <xf-button @click="reset">归零</xf-button>
  </xf-space>
  <div class="progress-demo">
    <xf-progress :percentage="percent" />
    <xf-progress :percentage="percent" status="success" />
    <xf-progress :percentage="percent" status="warning" />
    <xf-progress :percentage="percent" status="danger" />
    <xf-progress :percentage="percent" color="#6fb3c6" />
  </div>
</template>

<style scoped>
.progress-demo {
  display: grid;
  gap: 16px;
  margin-top: 16px;
}
</style>
