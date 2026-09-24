<script setup lang="ts">
import { reactive, ref, watch } from 'vue'
import {
  XfButton,
  XfCheckboxGroup,
  XfForm,
  XfFormItem,
  XfInput,
  XfInputNumber,
  type XfFormRule,
} from 'xfzh-ui-vue'

const model = reactive({
  name: '',
  email: '',
  phone: '',
  password: '',
  confirm: '',
  site: '',
  age: null as number | null,
  tags: [] as string[],
  account: '',
})
const form = ref()
const result = ref('')

const rules: Record<string, XfFormRule[]> = {
  name: [
    { required: true, message: '请填写用户名', trigger: 'blur' },
    { min: 2, max: 16, message: '长度为 2 到 16 个字符', trigger: 'blur' },
  ],
  email: [{ required: true, type: 'email', message: '请填写有效邮箱', trigger: 'blur' }],
  phone: [{ required: true, pattern: /^1\d{10}$/, message: '请填写 11 位手机号', trigger: 'blur' }],
  password: [{ required: true, min: 6, message: '密码至少 6 位', trigger: 'change' }],
  confirm: [
    {
      required: true,
      trigger: 'blur',
      validator: (value, data) => value === data.password || '两次密码不一致',
    },
  ],
  site: [{ type: 'url', message: '请填写以 http 开头的链接', trigger: 'blur' }],
  age: [
    { required: true, message: '请填写年龄', trigger: 'change' },
    { type: 'number', min: 18, max: 60, message: '年龄需在 18 到 60 之间', trigger: 'change' },
  ],
  tags: [{ required: true, type: 'array', min: 1, message: '至少选择一个标签', trigger: 'change' }],
  account: [
    {
      required: true,
      trigger: 'blur',
      validator: (value) =>
        new Promise((resolve) => {
          window.setTimeout(() => resolve(value === 'xf' ? '该账号已被占用' : true), 400)
        }),
    },
  ],
}

const tags = [
  { label: '设计', value: 'design' },
  { label: '研发', value: 'dev' },
  { label: '产品', value: 'product' },
]

watch(
  () => model.password,
  () => {
    if (model.confirm) void form.value?.validateField('confirm')
  },
)

async function submit() {
  try {
    await form.value.validate()
    result.value = '校验通过，可以提交'
  } catch {
    result.value = '请先按提示修正'
  }
}
</script>

<template>
  <div>
    <p style="margin: 0 0 12px; color: var(--xf-color-text-secondary)">
      密码在输入过程中校验，邮箱在离开输入框后校验。账号 xf 会在短暂等待后提示已被占用。
    </p>
    <xf-form
      ref="form"
      :model="model"
      :rules="rules"
      label-width="96"
      status-icon
      style="max-width: 520px"
      @submit="submit"
    >
      <xf-form-item label="用户名" prop="name">
        <xf-input v-model="model.name" placeholder="2 到 16 个字符" />
      </xf-form-item>
      <xf-form-item label="邮箱" prop="email">
        <xf-input v-model="model.email" placeholder="name@example.com" />
      </xf-form-item>
      <xf-form-item label="手机" prop="phone">
        <xf-input v-model="model.phone" placeholder="11 位手机号" />
      </xf-form-item>
      <xf-form-item label="密码" prop="password">
        <xf-input v-model="model.password" type="password" placeholder="至少 6 位" />
      </xf-form-item>
      <xf-form-item label="确认密码" prop="confirm">
        <xf-input v-model="model.confirm" type="password" placeholder="再次输入密码" />
      </xf-form-item>
      <xf-form-item label="主页" prop="site">
        <xf-input v-model="model.site" placeholder="https://example.com" />
      </xf-form-item>
      <xf-form-item label="年龄" prop="age">
        <xf-input-number v-model="model.age" :min="1" :max="80" />
      </xf-form-item>
      <xf-form-item label="标签" prop="tags">
        <xf-checkbox-group v-model="model.tags" :options="tags" />
      </xf-form-item>
      <xf-form-item label="账号" prop="account" help="失焦后会检查是否占用">
        <xf-input v-model="model.account" placeholder="试试 xf" />
      </xf-form-item>
      <xf-form-item>
        <xf-button type="primary" native-type="submit">提交</xf-button>
        <xf-button style="margin-left: 8px" @click="form.resetFields()">重置</xf-button>
      </xf-form-item>
    </xf-form>
    <p v-if="result" style="margin: 12px 0 0">{{ result }}</p>
  </div>
</template>
