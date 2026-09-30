<script setup lang="ts">
import { XfList, XfListItem } from 'xfzh-ui-vue'

const activities = ['整理札记', '校对引文', '补充配图']
</script>

<template>
  <xf-list header="本周待办" footer="共 3 项">
    <xf-list-item v-for="(item, index) in activities" :key="item">
      {{ item }}
      <template #extra>优先级 {{ ['高', '中', '低'][index] }}</template>
    </xf-list-item>
  </xf-list>
</template>
