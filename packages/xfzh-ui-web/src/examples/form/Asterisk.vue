<script setup lang="ts">
import { reactive } from 'vue'
import { XfCol, XfForm, XfFormItem, XfInput, XfRow } from 'xfzh-ui-vue'

const model = reactive({ email: '' })
const variants = [
  { title: '星号在前', asterisk: 'left' as const, hide: false, suffix: '' },
  { title: '星号在后', asterisk: 'right' as const, hide: false, suffix: '：' },
  { title: '隐藏星号', asterisk: 'left' as const, hide: true, suffix: '：' },
]
</script>

<template>
  <xf-row :gutter="24">
    <xf-col v-for="item in variants" :key="item.title" :span="24" :md="8">
      <p style="margin: 0 0 12px; color: var(--xf-color-text-secondary)">{{ item.title }}</p>
      <xf-form
        :model="model"
        label-width="96"
        :require-asterisk-position="item.asterisk"
        :hide-required-asterisk="item.hide"
        :label-suffix="item.suffix"
        :rules="{ email: [{ required: true, message: '请填写邮箱', trigger: 'blur' }] }"
      >
        <xf-form-item label="联系邮箱" prop="email">
          <xf-input v-model="model.email" placeholder="name@example.com" />
        </xf-form-item>
      </xf-form>
    </xf-col>
  </xf-row>
</template>
