<script setup lang="ts">
import { reactive, ref } from 'vue'
import { XfButton, XfForm, XfFormItem, XfInput, XfTextarea, type XfFormRule } from 'xfzh-ui-vue'

const model = reactive({ name: '陈溪', email: '', intro: '' })
const form = ref()
const tip = ref('名称有初始值，重置后会回到这一版')
const rules: Record<string, XfFormRule[]> = {
  name: [{ required: true, message: '请填写名称', trigger: 'blur' }],
  email: [{ required: true, type: 'email', message: '请填写有效邮箱', trigger: 'blur' }],
  intro: [{ required: true, min: 10, message: '简介至少 10 个字', trigger: 'blur' }],
}

async function checkAll() {
  try {
    await form.value.validate()
    tip.value = '全部通过'
  } catch {
    tip.value = '仍有未通过的项，已定位到第一处'
  }
}

async function checkName() {
  const message = await form.value.validateField('name')
  tip.value = message ? `名称：${message}` : '名称已通过'
}

function clear() {
  form.value.clearValidate()
  tip.value = '已清除提示，填写内容保留'
}

function reset() {
  form.value.resetFields()
  tip.value = '已恢复初始值'
}
</script>

<template>
  <div>
    <xf-form
      ref="form"
      :model="model"
      :rules="rules"
      label-width="72"
      scroll-to-error
      style="max-width: 480px"
    >
      <xf-form-item label="名称" prop="name">
        <xf-input v-model="model.name" />
      </xf-form-item>
      <xf-form-item label="邮箱" prop="email">
        <xf-input v-model="model.email" placeholder="name@example.com" />
      </xf-form-item>
      <xf-form-item label="简介" prop="intro">
        <xf-textarea v-model="model.intro" :rows="3" placeholder="至少 10 个字" />
      </xf-form-item>
    </xf-form>
    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px">
      <xf-button type="primary" @click="checkAll">校验全部</xf-button>
      <xf-button @click="checkName">只校验名称</xf-button>
      <xf-button @click="clear">清除提示</xf-button>
      <xf-button @click="reset">重置</xf-button>
    </div>
    <p style="margin: 12px 0 0">{{ tip }}</p>
  </div>
</template>
