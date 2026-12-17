<script setup lang="ts">
import { XfVirtualList } from '@xfzh/ui'

const items = Array.from({ length: 500 }, (_, i) => ({
  id: i + 1,
  name: `任务项 ${i + 1}`,
  status: i % 5 === 0 ? '已完成' : '进行中',
}))
</script>

<template>
  <xf-virtual-list
    :items="items"
    :item-height="44"
    :height="220"
    :item-key="(item: any) => item.id"
    class="list"
  >
    <template #default="{ item }">
      <div class="row">
        <span>{{ item.name }}</span>
        <span :class="['status', item.status === '进行中' ? 'on' : 'off']">{{ item.status }}</span>
      </div>
    </template>
  </xf-virtual-list>
</template>

<style scoped>
.list { border: 1px solid var(--xf-color-border); border-radius: var(--xf-radius-m); }
.row { display: flex; align-items: center; justify-content: space-between; width: 100%; font-size: var(--xf-font-size-s); }
.status { font-size: var(--xf-font-size-xs); }
.status.on { color: var(--xf-color-success); }
.status.off { color: var(--xf-color-danger); }
</style>
