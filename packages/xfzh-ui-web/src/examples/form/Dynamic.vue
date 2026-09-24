<script setup lang="ts">
import { reactive, ref } from 'vue'
import { XfButton, XfForm, XfFormItem, XfInput, type XfFormRule } from 'xfzh-ui-vue'

const model = reactive({
  contacts: [{ name: '', phone: '' }],
})
const form = ref()
const nameRule: XfFormRule[] = [{ required: true, message: '请填写姓名', trigger: 'blur' }]
const phoneRule: XfFormRule[] = [
  { required: true, pattern: /^1\d{10}$/, message: '请填写 11 位手机号', trigger: 'blur' },
]

function add() {
  model.contacts.push({ name: '', phone: '' })
}

function remove(index: number) {
  model.contacts.splice(index, 1)
}

async function submit() {
  await form.value.validate().catch(() => undefined)
}

function reset() {
  model.contacts.splice(0, model.contacts.length, { name: '', phone: '' })
  form.value?.clearValidate()
}
</script>

<template>
  <xf-form ref="form" :model="model" label-width="88" style="max-width: 640px" @submit="submit">
    <div
      v-for="(item, index) in model.contacts"
      :key="index"
      style="display: flex; gap: 12px; align-items: flex-start"
    >
      <xf-form-item :label="`联系人 ${index + 1}`" :prop="`contacts.${index}.name`" :rules="nameRule" style="flex: 1">
        <xf-input v-model="item.name" placeholder="姓名" />
      </xf-form-item>
      <xf-form-item label="电话" :prop="`contacts.${index}.phone`" :rules="phoneRule" style="flex: 1">
        <xf-input v-model="item.phone" placeholder="手机号" />
      </xf-form-item>
      <xf-button text type="danger" :disabled="model.contacts.length === 1" style="margin-top: 2px" @click="remove(index)">
        删除
      </xf-button>
    </div>
    <xf-form-item>
      <xf-button @click="add">新增联系人</xf-button>
      <xf-button type="primary" native-type="submit" style="margin-left: 8px">提交</xf-button>
      <xf-button style="margin-left: 8px" @click="reset">重置</xf-button>
    </xf-form-item>
  </xf-form>
</template>
