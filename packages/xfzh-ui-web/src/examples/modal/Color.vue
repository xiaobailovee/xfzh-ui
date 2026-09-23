<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal } from 'xfzh-ui-vue'

const presets = [
  { name: '默认', color: '' },
  { name: '松烟', color: 'rgb(28 31 36 / 55%)' },
  { name: '溪蓝', color: 'rgb(46 139 168 / 35%)' },
  { name: '朱砂', color: 'rgb(194 58 43 / 28%)' },
]

const open = ref(false)
const maskColor = ref('')
const customHex = ref('#1c1f24')

function pick(color: string) {
  maskColor.value = color
}

function pickCustom(event: Event) {
  const hex = (event.target as HTMLInputElement).value
  customHex.value = hex
  maskColor.value = hex
}
</script>

<template>
  <div class="doc-demo-play">
    <xf-button type="primary" @click="open = true">打开</xf-button>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">遮罩</span>
      <div class="doc-chips">
        <button
          v-for="item in presets"
          :key="item.name"
          type="button"
          class="doc-chip"
          :class="{ 'is-active': maskColor === item.color }"
          :style="{ background: item.color || 'var(--xf-color-text)' }"
          :title="item.name"
          :aria-label="item.name"
          @click="pick(item.color)"
        />
      </div>
      <label class="doc-demo-field">
        <span>自定义</span>
        <span class="doc-chip doc-chip--picker" :style="{ background: customHex }">
          <input type="color" :value="customHex" aria-label="自定义遮罩颜色" @input="pickCustom" />
        </span>
      </label>
    </div>
    <xf-modal v-model="open" title="遮罩颜色" :mask-color="maskColor || undefined">
      不传时使用默认遮罩。预设和色盘都会写到遮罩颜色上。
    </xf-modal>
  </div>
</template>
