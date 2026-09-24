<script setup lang="ts">
import { reactive } from 'vue'
import { XfCol, XfForm, XfFormItem, XfInput, XfRow } from 'xfzh-ui-vue'

const model = reactive({
  city: '杭州市西湖区',
  email: 'name@example.com',
  address: '溪浮路 18 号',
})

const layouts = [
  { title: '右对齐', position: 'right' as const },
  { title: '左对齐', position: 'left' as const },
  { title: '顶部', position: 'top' as const },
]
</script>

<template>
  <xf-row :gutter="24">
    <xf-col v-for="item in layouts" :key="item.position" :span="24" :md="8">
      <p style="margin: 0 0 12px; color: var(--xf-color-text-secondary)">{{ item.title }}</p>
      <xf-form :model="model" :label-position="item.position" label-width="88">
        <xf-form-item label="所在城市">
          <xf-input v-model="model.city" />
        </xf-form-item>
        <xf-form-item label="联系邮箱">
          <xf-input v-model="model.email" />
        </xf-form-item>
        <xf-form-item label="详细地址">
          <xf-input v-model="model.address" />
        </xf-form-item>
      </xf-form>
    </xf-col>
  </xf-row>
</template>
