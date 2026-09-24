<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  XfButton,
  XfForm,
  XfFormItem,
  XfInput,
  XfModal,
  XfSelect,
  XfSpace,
  XfTable,
  XfTextarea,
  type XfFormRule,
  type XfTableColumn,
  type XfTableKey,
  type XfTableRow,
} from 'xfzh-ui-vue'

const formOpen = ref(false)
const tableOpen = ref(false)
const saving = ref(false)
const saved = ref('')
const picked = ref('')
const form = ref()
const selectedKeys = ref<XfTableKey[]>([])
const model = reactive({
  title: '',
  category: '',
  content: '',
})

const rules: Record<string, XfFormRule[]> = {
  title: [{ required: true, message: '请填写标题', trigger: 'blur' }],
  category: [{ required: true, message: '请选择分类', trigger: 'change' }],
  content: [{ required: true, min: 6, message: '正文至少 6 个字', trigger: 'blur' }],
}

const categories = [
  { label: '随记', value: '随记' },
  { label: '设计', value: '设计' },
  { label: '工程', value: '工程' },
]

const columns: XfTableColumn[] = [
  { key: 'title', title: '标题', width: 160 },
  { key: 'category', title: '分类', width: 88 },
  { key: 'content', title: '正文' },
]

const rows: XfTableRow[] = [
  { id: 1, title: '西溪夜色', category: '随记', content: '沿河的灯比天黑得更慢。' },
  { id: 2, title: '封面留白', category: '设计', content: '标题靠左，日期放在右下。' },
  { id: 3, title: '列表滚动', category: '工程', content: '长列表只渲染可视区域。' },
  { id: 4, title: '雨天手记', category: '随记', content: '窗边的纸边微微翘起。' },
]

function showForm() {
  model.title = ''
  model.category = ''
  model.content = ''
  formOpen.value = true
}

function showTable() {
  selectedKeys.value = []
  tableOpen.value = true
}

async function confirmForm() {
  if (saving.value) return
  try {
    await form.value.validate()
  } catch {
    return
  }
  saving.value = true
  window.setTimeout(() => {
    saving.value = false
    saved.value = `${model.title} · ${model.category}`
    formOpen.value = false
  }, 400)
}

function confirmTable() {
  const names = rows
    .filter((row) => selectedKeys.value.includes(row.id as XfTableKey))
    .map((row) => String(row.title))
  picked.value = names.length ? names.join('、') : '未选择'
  tableOpen.value = false
}
</script>

<template>
  <div>
    <xf-space wrap>
      <xf-button type="primary" @click="showForm">表单</xf-button>
      <xf-button type="primary" @click="showTable">表格</xf-button>
    </xf-space>
    <p v-if="saved || picked" style="margin: 12px 0 0; color: var(--xf-color-text-secondary)">
      <span v-if="saved">已保存：{{ saved }}</span>
      <span v-if="saved && picked">；</span>
      <span v-if="picked">已选择：{{ picked }}</span>
    </p>
    <xf-modal
      v-model="formOpen"
      title="新建札记"
      footer
      destroy-on-close
      ok-text="保存"
      :ok-loading="saving"
      :close-on-ok="false"
      @ok="confirmForm"
    >
      <xf-form ref="form" :model="model" :rules="rules" label-width="72" @submit="confirmForm">
        <xf-form-item label="标题" prop="title">
          <xf-input v-model="model.title" placeholder="给这则札记起个名字" />
        </xf-form-item>
        <xf-form-item label="分类" prop="category">
          <xf-select v-model="model.category" :options="categories" placeholder="请选择分类" />
        </xf-form-item>
        <xf-form-item label="正文" prop="content">
          <xf-textarea v-model="model.content" placeholder="写一点内容" :rows="3" />
        </xf-form-item>
      </xf-form>
    </xf-modal>
    <xf-modal
      v-model="tableOpen"
      title="选择札记"
      size="lg"
      footer
      ok-text="确定"
      :close-on-ok="false"
      @ok="confirmTable"
    >
      <xf-table
        v-model:selected-keys="selectedKeys"
        :columns="columns"
        :data="rows"
        selection
        :toolbar="false"
      />
    </xf-modal>
  </div>
</template>
