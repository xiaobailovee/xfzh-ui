<script setup lang="ts">
import { computed, ref } from 'vue'
import { XfButton, XfModal, XfSpace } from '@xfzh/ui'

type Preset = 'any' | 'still' | 'button' | 'bare'

const open = ref(false)
const preset = ref<Preset>('any')

const view = computed(() => {
  if (preset.value === 'still') {
    return {
      title: '遮罩与键盘均不关闭',
      text: '点击遮罩或按 Esc 均不会关闭，请使用关闭按钮。',
      maskClosable: false,
      keyboard: false,
      footer: false,
      mask: true,
      closable: true,
    }
  }
  if (preset.value === 'button') {
    return {
      title: '仅通过底部按钮关闭',
      text: '无关闭按钮，遮罩与键盘均不触发关闭。',
      maskClosable: false,
      keyboard: false,
      footer: true,
      mask: true,
      closable: false,
    }
  }
  if (preset.value === 'bare') {
    return {
      title: '无遮罩',
      text: '弹窗后方的页面仍可操作。此弹窗仅可通过关闭按钮或底部按钮关闭。',
      maskClosable: false,
      keyboard: true,
      footer: true,
      mask: false,
      closable: true,
    }
  }
  return {
    title: '默认关闭行为',
    text: '关闭按钮、点击遮罩与 Esc 均可关闭。',
    maskClosable: true,
    keyboard: true,
    footer: false,
    mask: true,
    closable: true,
  }
})

function show(next: Preset) {
  preset.value = next
  open.value = true
}
</script>

<template>
  <div class="doc-demo-play">
    <xf-space wrap>
      <xf-button size="sm" @click="show('any')">默认可关闭</xf-button>
      <xf-button size="sm" @click="show('still')">遮罩不关闭</xf-button>
      <xf-button size="sm" @click="show('button')">仅底部按钮</xf-button>
      <xf-button size="sm" @click="show('bare')">无遮罩</xf-button>
    </xf-space>
    <xf-modal
      v-model="open"
      :title="view.title"
      :mask="view.mask"
      :mask-closable="view.maskClosable"
      :keyboard="view.keyboard"
      :closable="view.closable"
      :footer="view.footer"
    >
      {{ view.text }}
    </xf-modal>
  </div>
</template>
