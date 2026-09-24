<script setup lang="ts">
import { reactive } from 'vue'
import { XfButton, XfCol, XfForm, XfFormItem, XfInput, XfRow, XfSelect } from 'xfzh-ui-vue'

const sizes = [
  { title: '小型', size: 'sm' as const },
  { title: '默认', size: 'md' as const },
  { title: '大型', size: 'lg' as const },
]
const model = reactive({ name: '', city: '' })
const cities = [
  { label: '杭州', value: 'hangzhou' },
  { label: '苏州', value: 'suzhou' },
]
</script>

<template>
  <xf-row :gutter="24">
    <xf-col v-for="item in sizes" :key="item.size" :span="24" :md="8">
      <p style="margin: 0 0 12px; color: var(--xf-color-text-secondary)">{{ item.title }}</p>
      <xf-form :model="model" :size="item.size" label-width="64">
        <xf-form-item label="名称">
          <xf-input v-model="model.name" placeholder="请输入" />
        </xf-form-item>
        <xf-form-item label="城市">
          <xf-select v-model="model.city" :options="cities" placeholder="请选择" />
        </xf-form-item>
        <xf-form-item>
          <xf-button type="primary" native-type="submit">提交</xf-button>
        </xf-form-item>
      </xf-form>
    </xf-col>
  </xf-row>
</template>
