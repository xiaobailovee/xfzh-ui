<script setup lang="ts">
import { reactive } from 'vue'
import { XfButton, XfCol, XfForm, XfFormItem, XfInput, XfRow, XfSelect, XfTextarea } from 'xfzh-ui-vue'

const model = reactive({
  name: '',
  dept: '',
  phone: '',
  email: '',
  address: '',
})
const depts = [
  { label: '设计', value: 'design' },
  { label: '研发', value: 'dev' },
  { label: '产品', value: 'product' },
]
</script>

<template>
  <xf-form :model="model" label-position="top" @submit="() => {}">
    <xf-row :gutter="[16, 18]">
      <xf-col :span="24" :md="12">
        <xf-form-item label="姓名" required>
          <xf-input v-model="model.name" placeholder="请输入姓名" />
        </xf-form-item>
      </xf-col>
      <xf-col :span="24" :md="12">
        <xf-form-item label="部门">
          <xf-select v-model="model.dept" :options="depts" placeholder="请选择部门" />
        </xf-form-item>
      </xf-col>
      <xf-col :span="24" :md="12">
        <xf-form-item label="电话">
          <xf-input v-model="model.phone" placeholder="手机号码" />
        </xf-form-item>
      </xf-col>
      <xf-col :span="24" :md="12">
        <xf-form-item label="邮箱">
          <xf-input v-model="model.email" placeholder="name@example.com" />
        </xf-form-item>
      </xf-col>
      <xf-col :span="24">
        <xf-form-item label="地址">
          <xf-textarea v-model="model.address" placeholder="详细地址" :rows="2" />
        </xf-form-item>
      </xf-col>
      <xf-col :span="24">
        <xf-form-item>
          <div style="display: flex; justify-content: flex-end; width: 100%">
            <xf-button type="primary" native-type="submit">保存</xf-button>
          </div>
        </xf-form-item>
      </xf-col>
    </xf-row>
  </xf-form>
</template>
