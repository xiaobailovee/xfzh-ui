<script setup lang="ts">
import { ref } from 'vue'
import { XfCollapse, XfCollapseItem } from 'xfzh-ui-vue'

const active = ref([1])
</script>

<template>
  <xf-collapse v-model="active">
    <xf-collapse-item :name="1" title="溪浮札痕是什么">
      基于 Vue 3 的组件库，设计 token 与框架解耦。
    </xf-collapse-item>
    <xf-collapse-item :name="2" title="如何按需引入">
      通过解析器自动注入组件与样式，也可全量注册。
    </xf-collapse-item>
    <xf-collapse-item :name="3" title="主题如何定制">
      覆盖 CSS 变量即可定制颜色、圆角与间距。
    </xf-collapse-item>
  </xf-collapse>
</template>
