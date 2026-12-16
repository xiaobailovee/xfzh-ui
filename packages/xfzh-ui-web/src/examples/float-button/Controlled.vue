<script setup lang="ts">
import { ref } from 'vue'
import { XfFloatButton, XfFloatButtonGroup, XfSwitch } from '@xfzh/ui'

const open = ref(false)
</script>

<template>
  <div class="doc-demo-play">
    <span class="doc-demo-field">
      <xf-switch v-model="open" />
      受控展开：{{ open ? '展开' : '收起' }}
    </span>
    <div class="doc-float-row">
      <xf-float-button-group v-model:open="open" trigger="click" inline icon="menu" tooltip="操作">
        <xf-float-button inline type="primary" icon="plus" tooltip="新建" />
        <xf-float-button inline icon="search" tooltip="搜索" />
      </xf-float-button-group>
    </div>
  </div>
</template>

<style scoped>
.doc-float-row {
  display: flex;
  justify-content: flex-end;
  padding: 16px;
  border: 1px solid var(--xf-color-border);
  border-radius: 10px;
  background: var(--xf-color-bg-muted);
}
</style>
