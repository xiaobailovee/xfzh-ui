<script setup lang="ts">
import { ref } from 'vue'
import { XfCollapse, XfCollapseItem } from 'xfzh-ui-vue'

const active = ref([])
</script>

<template>
  <xf-collapse v-model="active">
    <xf-collapse-item :name="1" title="可展开的面板">
      内容可见。
    </xf-collapse-item>
    <xf-collapse-item :name="2" title="禁用的面板" disabled>
      不可展开。
    </xf-collapse-item>
  </xf-collapse>
</template>
