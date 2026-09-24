<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  XfButton,
  XfCheckboxGroup,
  XfForm,
  XfFormItem,
  XfInput,
  XfInputNumber,
  XfRadioGroup,
  XfRate,
  XfSelect,
  XfSlider,
  XfSwitch,
  XfTextarea,
  type XfFormRule,
} from 'xfzh-ui-vue'

const model = reactive({
  name: '',
  email: '',
  city: '',
  role: 'design',
  years: 3,
  skills: ['ui'],
  notify: true,
  level: 60,
  intro: '',
  score: 4,
})
const form = ref()
const result = ref('')

const rules: Record<string, XfFormRule[]> = {
  name: [{ required: true, message: '请填写姓名', trigger: 'blur' }],
  email: [{ required: true, type: 'email', message: '请填写有效邮箱', trigger: 'blur' }],
  city: [{ required: true, message: '请选择城市', trigger: 'change' }],
  intro: [{ required: true, min: 10, message: '简介至少 10 个字', trigger: 'blur' }],
}

const cities = [
  { label: '杭州', value: 'hangzhou' },
  { label: '苏州', value: 'suzhou' },
  { label: '成都', value: 'chengdu' },
]
const roles = [
  { label: '设计', value: 'design' },
  { label: '研发', value: 'dev' },
  { label: '产品', value: 'product' },
]
const skills = [
  { label: '界面', value: 'ui' },
  { label: '组件', value: 'component' },
  { label: '文档', value: 'doc' },
]

async function submit() {
  try {
    await form.value.validate()
    result.value = `已提交 ${model.name} 的资料`
  } catch {
    result.value = '请先按提示修正'
  }
}
</script>

<template>
  <div>
    <xf-form
      ref="form"
      :model="model"
      :rules="rules"
      label-width="88"
      style="max-width: 560px"
      @submit="submit"
    >
      <xf-form-item label="姓名" prop="name">
        <xf-input v-model="model.name" placeholder="请输入姓名" />
      </xf-form-item>
      <xf-form-item label="邮箱" prop="email">
        <xf-input v-model="model.email" placeholder="name@example.com" />
      </xf-form-item>
      <xf-form-item label="城市" prop="city">
        <xf-select v-model="model.city" :options="cities" placeholder="请选择城市" />
      </xf-form-item>
      <xf-form-item label="角色" prop="role">
        <xf-radio-group v-model="model.role" :options="roles" />
      </xf-form-item>
      <xf-form-item label="年限" prop="years">
        <xf-input-number v-model="model.years" :min="0" :max="40" />
      </xf-form-item>
      <xf-form-item label="方向" prop="skills">
        <xf-checkbox-group v-model="model.skills" :options="skills" />
      </xf-form-item>
      <xf-form-item label="通知" prop="notify">
        <xf-switch v-model="model.notify" />
      </xf-form-item>
      <xf-form-item label="熟练度" prop="level">
        <xf-slider v-model="model.level" />
      </xf-form-item>
      <xf-form-item label="简介" prop="intro">
        <xf-textarea v-model="model.intro" placeholder="用一段话介绍目前在做的事" :rows="3" />
      </xf-form-item>
      <xf-form-item label="评分" prop="score">
        <xf-rate v-model="model.score" />
      </xf-form-item>
      <xf-form-item>
        <xf-button type="primary" native-type="submit">提交</xf-button>
        <xf-button style="margin-left: 8px" @click="form.resetFields()">重置</xf-button>
      </xf-form-item>
    </xf-form>
    <p v-if="result" style="margin: 12px 0 0">{{ result }}</p>
  </div>
</template>
