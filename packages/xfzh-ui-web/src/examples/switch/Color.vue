<script setup lang="ts">
import { ref } from 'vue'
import { XfSwitch } from 'xfzh-ui-vue'

const on = ref(true)
const presets = [
  { name: '溪蓝', color: 'var(--xf-color-primary)' },
  { name: '成功', color: 'var(--xf-color-success)' },
  { name: '警告', color: 'var(--xf-color-warning)' },
  { name: '危险', color: 'var(--xf-color-danger)' },
  { name: '信息', color: 'var(--xf-color-info)' },
]

const activeColor = ref(presets[0].color)
const inactiveColor = ref('var(--xf-color-border)')
const customHex = ref('#2E8BA8')
const customOff = ref('#D4CFC4')

function pickActive(color: string) {
  activeColor.value = color
}

function pickActiveCustom(event: Event) {
  const hex = (event.target as HTMLInputElement).value
  customHex.value = hex
  activeColor.value = hex
}

function pickInactiveCustom(event: Event) {
  const hex = (event.target as HTMLInputElement).value
  customOff.value = hex
  inactiveColor.value = hex
}
</script>

<template>
  <div class="doc-demo-play">
    <xf-switch v-model="on" :active-color="activeColor" :inactive-color="inactiveColor" />
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">打开色</span>
      <div class="doc-chips">
        <button
          v-for="item in presets"
          :key="item.name"
          type="button"
          class="doc-chip"
          :class="{ 'is-active': activeColor === item.color }"
          :style="{ background: item.color }"
          :title="item.name"
          :aria-label="item.name"
          @click="pickActive(item.color)"
        />
      </div>
      <label class="doc-demo-field">
        <span>自定义打开色</span>
        <span class="doc-chip doc-chip--picker" :style="{ background: customHex }">
          <input type="color" :value="customHex" aria-label="自定义打开色" @input="pickActiveCustom" />
        </span>
      </label>
      <label class="doc-demo-field">
        <span>自定义关闭色</span>
        <span class="doc-chip doc-chip--picker" :style="{ background: customOff }">
          <input type="color" :value="customOff" aria-label="自定义关闭色" @input="pickInactiveCustom" />
        </span>
      </label>
    </div>
  </div>
</template>
