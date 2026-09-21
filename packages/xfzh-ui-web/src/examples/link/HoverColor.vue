<script setup lang="ts">
import { ref } from 'vue'
import { XfLink } from 'xfzh-ui-vue'

const presets = [
  { name: '溪蓝', color: 'var(--xf-color-primary)' },
  { name: '成功', color: 'var(--xf-color-success)' },
  { name: '警告', color: 'var(--xf-color-warning)' },
  { name: '危险', color: 'var(--xf-color-danger)' },
  { name: '信息', color: 'var(--xf-color-info)' },
  { name: '松烟', color: 'var(--xf-color-text)' },
]

const hoverColor = ref(presets[0].color)
const customHex = ref('#2E8BA8')

function pick(color: string) {
  hoverColor.value = color
}

function pickCustom(event: Event) {
  const hex = (event.target as HTMLInputElement).value
  customHex.value = hex
  hoverColor.value = hex
}
</script>

<template>
  <div class="doc-demo-play">
    <xf-link type="primary" :hover-color="hoverColor">将鼠标移到这里查看悬停色</xf-link>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">预设</span>
      <div class="doc-chips">
        <button
          v-for="item in presets"
          :key="item.name"
          type="button"
          class="doc-chip"
          :class="{ 'is-active': hoverColor === item.color }"
          :style="{ background: item.color }"
          :title="item.name"
          :aria-label="item.name"
          @click="pick(item.color)"
        />
      </div>
      <label class="doc-demo-field">
        <span>自定义</span>
        <span class="doc-chip doc-chip--picker" :style="{ background: customHex }">
          <input type="color" :value="customHex" aria-label="自定义悬停色" @input="pickCustom" />
        </span>
      </label>
    </div>
  </div>
</template>
