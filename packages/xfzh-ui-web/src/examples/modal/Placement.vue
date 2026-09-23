<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal, XfSlider, XfSpace } from 'xfzh-ui-vue'
import type { XfModalAlign } from 'xfzh-ui-vue'

const open = ref(false)
const align = ref<XfModalAlign>('center')
const top = ref(12)
</script>

<template>
  <div class="doc-demo-play">
    <xf-space>
      <xf-button size="sm" :type="align === 'center' ? 'primary' : 'default'" @click="align = 'center'">居中</xf-button>
      <xf-button size="sm" :type="align === 'top' ? 'primary' : 'default'" @click="align = 'top'">距顶</xf-button>
      <xf-button type="primary" @click="open = true">打开</xf-button>
    </xf-space>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">距顶 {{ top }}vh</span>
      <xf-slider v-model="top" :min="4" :max="30" />
    </div>
    <xf-modal v-model="open" title="摆放位置" :align="align" :top="`${top}vh`">
      居中时忽略距顶。改为距顶后，滑块控制弹窗离视口顶部的距离。
    </xf-modal>
  </div>
</template>
