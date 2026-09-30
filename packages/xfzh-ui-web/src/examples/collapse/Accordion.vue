<script setup lang="ts">
import { ref } from 'vue'
import { XfCollapse, XfCollapseItem } from 'xfzh-ui-vue'

const active = ref('a')
</script>

<template>
  <xf-collapse v-model="active" accordion>
    <xf-collapse-item name="a" title="每日精选">
      只保留一篇值得读的内容。
    </xf-collapse-item>
    <xf-collapse-item name="b" title="往期归档">
      归档内容按月份整理，可随时回看。
    </xf-collapse-item>
    <xf-collapse-item name="c" title="订阅管理">
      在设置中可以随时调整订阅偏好。
    </xf-collapse-item>
  </xf-collapse>
</template>
