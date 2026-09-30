<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfDrawer, XfSpace } from 'xfzh-ui-vue'

const open = ref(false)
const size = ref<string | number>()

function show(value: string | number) {
  size.value = value
  open.value = true
}
</script>

<template>
  <xf-space>
    <xf-button @click="show(320)">320 像素</xf-button>
    <xf-button @click="show(480)">480 像素</xf-button>
    <xf-button @click="show('60vw')">60vw</xf-button>
  </xf-space>
  <xf-drawer v-model="open" :size="size" title="尺寸">
    size 支持像素、百分比等任意 CSS 宽度值；不设置时使用默认尺寸。
  </xf-drawer>
</template>
