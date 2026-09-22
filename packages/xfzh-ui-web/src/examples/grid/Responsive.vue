<script setup lang="ts">
import { XfCol, XfRow } from 'xfzh-ui-vue'
</script>

<template>
  <div class="doc-grid-stack">
    <p class="doc-demo-field">缩放视口宽度，栏宽按 xs / sm / md / lg / xl / xxl 逐级继承。</p>
    <xf-row :gutter="{ xs: 8, md: 16, xl: 24 }">
      <xf-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" :xxl="3">
        <div class="doc-grid-cell">自适应</div>
      </xf-col>
      <xf-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" :xxl="3">
        <div class="doc-grid-cell doc-grid-cell--alt">自适应</div>
      </xf-col>
      <xf-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" :xxl="3">
        <div class="doc-grid-cell">自适应</div>
      </xf-col>
      <xf-col :xs="24" :sm="12" :md="8" :lg="6" :xl="4" :xxl="3">
        <div class="doc-grid-cell doc-grid-cell--alt">自适应</div>
      </xf-col>
    </xf-row>
    <xf-row :gutter="8">
      <xf-col :xs="{ span: 24 }" :md="{ span: 12 }" :lg="{ span: 8, offset: 2 }">
        <div class="doc-grid-cell">对象配置</div>
      </xf-col>
      <xf-col :xs="{ span: 24 }" :md="{ span: 12 }" :lg="{ span: 8, offset: 2 }">
        <div class="doc-grid-cell doc-grid-cell--alt">对象配置</div>
      </xf-col>
    </xf-row>
  </div>
</template>
