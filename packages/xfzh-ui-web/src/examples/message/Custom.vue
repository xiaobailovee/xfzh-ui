<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, message } from 'xfzh-ui-vue'

const presets = [
  { name: '溪蓝', color: 'var(--xf-color-primary)' },
  { name: '成功', color: 'var(--xf-color-success)' },
  { name: '警告', color: 'var(--xf-color-warning)' },
  { name: '危险', color: 'var(--xf-color-danger)' },
  { name: '信息', color: 'var(--xf-color-info)' },
  { name: '松烟', color: 'var(--xf-color-text)' },
]

const color = ref(presets[0].color)
const customHex = ref('#2E8BA8')
const icon = ref('star')
const icons = ['star', 'badge-check', 'info', 'warning']

function pick(next: string) {
  color.value = next
}

function pickCustom(event: Event) {
  const hex = (event.target as HTMLInputElement).value
  customHex.value = hex
  color.value = hex
}
</script>

<template>
  <div class="doc-demo-play">
    <xf-button type="primary" @click="message.open({ content: '自定义图标与颜色', icon, color })">
      弹出消息
    </xf-button>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">图标</span>
      <div class="doc-chips">
        <xf-button
          v-for="item in icons"
          :key="item"
          size="sm"
          :type="icon === item ? 'primary' : 'default'"
          :icon="item"
          @click="icon = item"
        />
      </div>
      <span class="doc-demo-field">预设</span>
      <div class="doc-chips">
        <button
          v-for="item in presets"
          :key="item.name"
          type="button"
          class="doc-chip"
          :class="{ 'is-active': color === item.color }"
          :style="{ background: item.color }"
          :title="item.name"
          :aria-label="item.name"
          @click="pick(item.color)"
        />
      </div>
      <label class="doc-demo-field">
        <span>自定义</span>
        <span class="doc-chip doc-chip--picker" :style="{ background: customHex }">
          <input type="color" :value="customHex" aria-label="自定义颜色" @input="pickCustom" />
        </span>
      </label>
    </div>
  </div>
</template>
