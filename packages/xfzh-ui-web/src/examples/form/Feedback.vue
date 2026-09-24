<script setup lang="ts">
import { reactive, ref } from 'vue'
import { XfButton, XfForm, XfFormItem, XfIcon, XfInput, XfTextarea, type XfFormRule } from 'xfzh-ui-vue'

const model = reactive({ nick: '', email: '', note: '' })
const form = ref()
const rules: Record<string, XfFormRule[]> = {
  nick: [{ required: true, min: 2, message: '昵称至少 2 个字', trigger: 'blur' }],
  email: [{ required: true, type: 'email', message: '邮箱格式不正确', trigger: 'blur' }],
}
</script>

<template>
  <xf-form
    ref="form"
    :model="model"
    :rules="rules"
    label-width="88"
    status-icon
    inline-message
    style="max-width: 640px"
    @submit="form.validate().catch(() => undefined)"
  >
    <xf-form-item prop="nick" help="2 到 16 个字符，将显示在公开页面">
      <template #label>
        <span style="display: inline-flex; align-items: center; gap: 4px">
          <xf-icon name="info" :size="14" />
          昵称
        </span>
      </template>
      <xf-input v-model="model.nick" placeholder="请输入昵称" />
    </xf-form-item>
    <xf-form-item label="邮箱" prop="email" extra="用于接收通知，不会公开">
      <xf-input v-model="model.email" placeholder="name@example.com" />
    </xf-form-item>
    <xf-form-item label="备注" error="请补充具体说明">
      <xf-textarea v-model="model.note" placeholder="发生了什么" :rows="2" />
    </xf-form-item>
    <xf-form-item>
      <xf-button type="primary" native-type="submit">校验</xf-button>
    </xf-form-item>
  </xf-form>
</template>
