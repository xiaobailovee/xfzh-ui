<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfSpace, XfSwitch } from 'xfzh-ui-vue'

const circle = ref(true)
</script>

<template>
  <div class="doc-demo-play">
    <xf-space wrap>
      <xf-button circle icon="plus" />
      <xf-button type="primary" circle icon="search" />
      <xf-button type="danger" circle icon="trash" />
    </xf-space>
    <div class="doc-demo-toolbar">
      <label class="doc-demo-field">
        <span>圆形按钮</span>
        <xf-switch v-model="circle" />
      </label>
      <xf-button type="primary" icon="plus" :circle="circle">新增</xf-button>
    </div>
  </div>
</template>
