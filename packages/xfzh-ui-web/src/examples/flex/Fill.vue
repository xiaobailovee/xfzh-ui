<script setup lang="ts">
import { XfFlex, XfFlexItem } from 'xfzh-ui-vue'
</script>

<template>
  <xf-flex vertical :gap="12">
    <xf-flex :gap="8">
      <xf-flex-item flex="160px">
        <div class="doc-grid-cell">160px</div>
      </xf-flex-item>
      <xf-flex-item flex="auto">
        <div class="doc-grid-cell doc-grid-cell--alt">auto</div>
      </xf-flex-item>
    </xf-flex>
    <xf-flex :gap="8">
      <xf-flex-item :flex="2">
        <div class="doc-grid-cell">flex 2</div>
      </xf-flex-item>
      <xf-flex-item :flex="1">
        <div class="doc-grid-cell doc-grid-cell--alt">flex 1</div>
      </xf-flex-item>
      <xf-flex-item flex="120px">
        <div class="doc-grid-cell">120px</div>
      </xf-flex-item>
    </xf-flex>
  </xf-flex>
</template>
