<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfDrawer, XfSpace } from 'xfzh-ui-vue'
import type { XfDrawerPlacement } from 'xfzh-ui-vue'

const open = ref(false)
const placement = ref<XfDrawerPlacement>('right')

function show(value: XfDrawerPlacement) {
  placement.value = value
  open.value = true
}
</script>

<template>
  <xf-space>
    <xf-button @click="show('right')">右侧滑出</xf-button>
    <xf-button @click="show('left')">左侧滑出</xf-button>
    <xf-button @click="show('top')">顶部滑出</xf-button>
    <xf-button @click="show('bottom')">底部滑出</xf-button>
  </xf-space>
  <xf-drawer v-model="open" :placement="placement" title="方向">
    placement 决定抽屉的滑出方向：right、left、top、bottom。左右方向 size
    表示宽度，上下方向表示高度。
  </xf-drawer>
</template>
