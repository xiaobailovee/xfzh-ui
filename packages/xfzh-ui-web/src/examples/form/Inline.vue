<script setup lang="ts">
import { reactive, ref } from 'vue'
import { XfButton, XfForm, XfFormItem, XfInput, XfSelect } from 'xfzh-ui-vue'

const model = reactive({ keyword: '', city: '', status: 'all' })
const result = ref('尚未查询')
const cities = [
  { label: '全部城市', value: '' },
  { label: '杭州', value: 'hangzhou' },
  { label: '苏州', value: 'suzhou' },
]
const statuses = [
  { label: '全部', value: 'all' },
  { label: '进行中', value: 'open' },
  { label: '已完成', value: 'done' },
]

function submit() {
  const city = cities.find((item) => item.value === model.city)?.label
  const status = statuses.find((item) => item.value === model.status)?.label
  result.value = `关键词「${model.keyword || '不限'}」，${city}，${status}`
}

function reset() {
  model.keyword = ''
  model.city = ''
  model.status = 'all'
  result.value = '尚未查询'
}
</script>

<template>
  <div>
    <xf-form :model="model" inline label-suffix="：" @submit="submit">
      <xf-form-item label="关键词">
        <xf-input v-model="model.keyword" placeholder="名称或编号" clearable />
      </xf-form-item>
      <xf-form-item label="城市">
        <xf-select v-model="model.city" :options="cities" />
      </xf-form-item>
      <xf-form-item label="状态">
        <xf-select v-model="model.status" :options="statuses" />
      </xf-form-item>
      <xf-form-item>
        <xf-button type="primary" native-type="submit">查询</xf-button>
        <xf-button style="margin-left: 8px" @click="reset">重置</xf-button>
      </xf-form-item>
    </xf-form>
    <p style="margin: 12px 0 0">{{ result }}</p>
  </div>
</template>
