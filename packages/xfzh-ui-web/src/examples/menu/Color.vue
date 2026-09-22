<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { XfMenu } from 'xfzh-ui-vue'
import { menuItems } from './items'

const selectedKeys = ref(['notes-all'])

const fields = reactive([
  {
    key: 'backgroundColor',
    label: '菜单栏背景',
    hex: '#f8f7f4',
    value: 'var(--xf-color-bg)',
    presets: [
      { name: '宣纸', color: 'var(--xf-color-bg)' },
      { name: '纸面', color: 'var(--xf-color-bg-elevated)' },
      { name: '浅底', color: 'var(--xf-color-bg-muted)' },
      { name: '溪蓝浅', color: 'var(--xf-color-primary-soft)' },
    ],
  },
  {
    key: 'submenuColor',
    label: '子菜单背景',
    hex: '#ffffff',
    value: 'var(--xf-color-bg-elevated)',
    presets: [
      { name: '纸面', color: 'var(--xf-color-bg-elevated)' },
      { name: '浅底', color: 'var(--xf-color-bg-muted)' },
      { name: '溪蓝浅', color: 'var(--xf-color-primary-soft)' },
      { name: '苔色浅', color: 'var(--xf-color-success-soft)' },
    ],
  },
  {
    key: 'itemColor',
    label: '子项文字',
    hex: '#2a2e30',
    value: 'var(--xf-color-text)',
    presets: [
      { name: '松烟', color: 'var(--xf-color-text)' },
      { name: '淡墨', color: 'var(--xf-color-text-secondary)' },
      { name: '溪蓝', color: 'var(--xf-color-primary)' },
      { name: '花青', color: 'var(--xf-color-info)' },
    ],
  },
  {
    key: 'hoverBackgroundColor',
    label: '悬停背景',
    hex: '#f1efec',
    value: 'var(--xf-color-bg-muted)',
    presets: [
      { name: '浅底', color: 'var(--xf-color-bg-muted)' },
      { name: '溪蓝浅', color: 'var(--xf-color-primary-soft)' },
      { name: '苔色浅', color: 'var(--xf-color-success-soft)' },
      { name: '藤黄浅', color: 'var(--xf-color-warning-soft)' },
    ],
  },
  {
    key: 'hoverTextColor',
    label: '悬停文字',
    hex: '#2a2e30',
    value: 'var(--xf-color-text)',
    presets: [
      { name: '松烟', color: 'var(--xf-color-text)' },
      { name: '溪蓝', color: 'var(--xf-color-primary)' },
      { name: '苔色', color: 'var(--xf-color-success)' },
      { name: '花青', color: 'var(--xf-color-info)' },
    ],
  },
  {
    key: 'activeBackgroundColor',
    label: '选中背景',
    hex: '#ebf4f5',
    value: 'var(--xf-color-primary-soft)',
    presets: [
      { name: '溪蓝浅', color: 'var(--xf-color-primary-soft)' },
      { name: '苔色浅', color: 'var(--xf-color-success-soft)' },
      { name: '藤黄浅', color: 'var(--xf-color-warning-soft)' },
      { name: '花青浅', color: 'var(--xf-color-info-soft)' },
    ],
  },
  {
    key: 'activeTextColor',
    label: '选中文字',
    hex: '#2e8ba8',
    value: 'var(--xf-color-primary)',
    presets: [
      { name: '溪蓝', color: 'var(--xf-color-primary)' },
      { name: '苔色', color: 'var(--xf-color-success)' },
      { name: '藤黄', color: 'var(--xf-color-warning)' },
      { name: '花青', color: 'var(--xf-color-info)' },
    ],
  },
])

const colors = computed(() => Object.fromEntries(fields.map((field) => [field.key, field.value])))

function pick(field: (typeof fields)[number], color: string) {
  field.value = color
}

function pickCustom(field: (typeof fields)[number], event: Event) {
  const hex = (event.target as HTMLInputElement).value
  field.hex = hex
  field.value = hex
}
</script>

<template>
  <div class="doc-demo-play">
    <div class="doc-menu-inline">
      <xf-menu
        v-model:selected-keys="selectedKeys"
        :items="menuItems"
        :default-open-keys="['notes']"
        :background-color="colors.backgroundColor"
        :submenu-color="colors.submenuColor"
        :item-color="colors.itemColor"
        :hover-background-color="colors.hoverBackgroundColor"
        :hover-text-color="colors.hoverTextColor"
        :active-background-color="colors.activeBackgroundColor"
        :active-text-color="colors.activeTextColor"
      />
    </div>
    <div v-for="field in fields" :key="field.key" class="doc-demo-toolbar">
      <span class="doc-demo-field">{{ field.label }}</span>
      <div class="doc-chips">
        <button
          v-for="item in field.presets"
          :key="item.name"
          type="button"
          class="doc-chip"
          :class="{ 'is-active': field.value === item.color }"
          :style="{ background: item.color }"
          :title="item.name"
          :aria-label="`${field.label} ${item.name}`"
          @click="pick(field, item.color)"
        />
      </div>
      <label class="doc-demo-field">
        <span>自定义</span>
        <span class="doc-chip doc-chip--picker" :style="{ background: field.hex }">
          <input type="color" :value="field.hex" :aria-label="`${field.label}自定义`" @input="pickCustom(field, $event)" />
        </span>
      </label>
    </div>
  </div>
</template>
