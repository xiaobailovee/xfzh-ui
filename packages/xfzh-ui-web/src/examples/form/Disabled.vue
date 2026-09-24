<script setup lang="ts">
import { reactive } from 'vue'
import { XfButton, XfCol, XfForm, XfFormItem, XfInput, XfRow, XfSlider, XfSwitch } from 'xfzh-ui-vue'

const model = reactive({ name: '陈溪', notify: true, level: 40 })
</script>

<template>
  <xf-row :gutter="24">
    <xf-col :span="24" :md="12">
      <p style="margin: 0 0 12px; color: var(--xf-color-text-secondary)">可编辑</p>
      <xf-form :model="model" label-width="72">
        <xf-form-item label="名称"><xf-input v-model="model.name" /></xf-form-item>
        <xf-form-item label="通知"><xf-switch v-model="model.notify" /></xf-form-item>
        <xf-form-item label="进度"><xf-slider v-model="model.level" /></xf-form-item>
        <xf-form-item><xf-button type="primary">保存</xf-button></xf-form-item>
      </xf-form>
    </xf-col>
    <xf-col :span="24" :md="12">
      <p style="margin: 0 0 12px; color: var(--xf-color-text-secondary)">整表禁用</p>
      <xf-form :model="model" label-width="72" disabled>
        <xf-form-item label="名称"><xf-input v-model="model.name" /></xf-form-item>
        <xf-form-item label="通知"><xf-switch v-model="model.notify" /></xf-form-item>
        <xf-form-item label="进度"><xf-slider v-model="model.level" /></xf-form-item>
        <xf-form-item><xf-button type="primary">保存</xf-button></xf-form-item>
      </xf-form>
    </xf-col>
  </xf-row>
</template>
