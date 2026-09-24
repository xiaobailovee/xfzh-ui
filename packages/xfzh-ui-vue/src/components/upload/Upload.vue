<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { useFormControl } from '../form/useFormControl'
import type { XfUploadFile, XfUploadProps } from './upload'

defineOptions({ name: 'XfUpload' })

const props = withDefaults(defineProps<XfUploadProps>(), {
  modelValue: () => [],
  multiple: true,
  listType: 'text',
  name: 'file',
  autoUpload: true,
  showFileList: true,
})

const emit = defineEmits<{
  'update:modelValue': [value: XfUploadFile[]]
  change: [value: XfUploadFile[]]
  remove: [file: XfUploadFile]
  success: [file: XfUploadFile]
  error: [file: XfUploadFile]
  exceed: [files: File[]]
}>()

const ns = useNamespace('upload')
const { disabled, notify } = useFormControl(props)
const inputRef = ref<HTMLInputElement | null>(null)
const dragging = ref(false)
const list = ref<XfUploadFile[]>([])
let seed = 0

watch(
  () => props.modelValue,
  (value) => {
    list.value = value
  },
  { immediate: true },
)

const classes = computed(() => [
  ns.b(),
  ns.m(props.listType),
  ns.is('disabled', disabled.value),
  ns.is('drag', props.drag),
  ns.is('over', dragging.value),
])

function update(next: XfUploadFile[]) {
  list.value = next
  emit('update:modelValue', next)
  emit('change', next)
  notify('change')
}

function patch(uid: string, partial: Partial<XfUploadFile>) {
  update(list.value.map((item) => (item.uid === uid ? { ...item, ...partial } : item)))
}

function upload(file: XfUploadFile) {
  if (props.customRequest) {
    props.customRequest({
      file,
      onProgress: (percent) => patch(file.uid, { percent, status: 'uploading' }),
      onSuccess: (url) => {
        patch(file.uid, { status: 'done', percent: 100, url: url ?? file.url })
        emit('success', { ...file, status: 'done', percent: 100, url })
      },
      onError: () => {
        patch(file.uid, { status: 'error' })
        emit('error', { ...file, status: 'error' })
      },
    })
    return
  }
  if (!props.action) {
    patch(file.uid, { status: 'done', percent: 100 })
    emit('success', { ...file, status: 'done', percent: 100 })
    return
  }
  const xhr = new XMLHttpRequest()
  const body = new FormData()
  Object.entries(props.data ?? {}).forEach(([key, value]) => body.append(key, value))
  if (file.raw) body.append(props.name, file.raw)
  xhr.upload.onprogress = (event) => {
    if (!event.lengthComputable) return
    patch(file.uid, { status: 'uploading', percent: Math.round((event.loaded / event.total) * 100) })
  }
  xhr.onload = () => {
    if (xhr.status >= 200 && xhr.status < 300) {
      patch(file.uid, { status: 'done', percent: 100 })
      emit('success', { ...file, status: 'done', percent: 100 })
    } else {
      patch(file.uid, { status: 'error' })
      emit('error', { ...file, status: 'error' })
    }
  }
  xhr.onerror = () => {
    patch(file.uid, { status: 'error' })
    emit('error', { ...file, status: 'error' })
  }
  xhr.open('POST', props.action)
  Object.entries(props.headers ?? {}).forEach(([key, value]) => xhr.setRequestHeader(key, value))
  xhr.send(body)
}

async function take(files: File[]) {
  if (disabled.value) return
  const room = props.limit === undefined ? files.length : Math.max(0, props.limit - list.value.length)
  if (files.length > room) emit('exceed', files)
  const accepted = files.slice(0, room)
  const start = list.value.length
  const next = [...list.value]
  for (const raw of accepted) {
    if (props.beforeUpload) {
      const allowed = await props.beforeUpload(raw, next)
      if (!allowed) continue
    }
    const item: XfUploadFile = {
      uid: `${Date.now()}-${seed++}`,
      name: raw.name,
      size: raw.size,
      type: raw.type,
      status: props.autoUpload ? 'uploading' : 'ready',
      percent: 0,
      url: raw.type.startsWith('image/') ? URL.createObjectURL(raw) : undefined,
      raw,
    }
    next.push(item)
  }
  const added = next.slice(start)
  update(next)
  if (props.autoUpload) added.forEach(upload)
}

function onChange(event: Event) {
  const input = event.target as HTMLInputElement
  void take(Array.from(input.files ?? []))
  input.value = ''
}

function onDrop(event: DragEvent) {
  dragging.value = false
  if (disabled.value) return
  void take(Array.from(event.dataTransfer?.files ?? []))
}

function remove(file: XfUploadFile) {
  if (file.url?.startsWith('blob:')) URL.revokeObjectURL(file.url)
  update(list.value.filter((item) => item.uid !== file.uid))
  emit('remove', file)
}

function open() {
  if (!disabled.value) inputRef.value?.click()
}

defineExpose({ open, submit: () => list.value.filter((item) => item.status === 'ready').forEach(upload) })
</script>

<template>
  <div :class="classes">
    <div
      :class="ns.e('trigger')"
      @click="open"
      @dragover.prevent="dragging = true"
      @dragleave.prevent="dragging = false"
      @drop.prevent="onDrop"
    >
      <input
        ref="inputRef"
        :class="ns.e('input')"
        type="file"
        :accept="accept"
        :multiple="multiple"
        :disabled="disabled"
        @change="onChange"
      />
      <slot>
        <span :class="ns.e('button')">
          <xf-icon name="upload" :size="16" />
          {{ drag ? '点击或拖拽文件到此处' : '选择文件' }}
        </span>
      </slot>
    </div>
    <ul v-if="showFileList && list.length" :class="ns.e('list')">
      <li v-for="file in list" :key="file.uid" :class="[ns.e('file'), ns.is(file.status, true)]">
        <img v-if="listType === 'picture' && file.url" :class="ns.e('thumb')" :src="file.url" alt="" />
        <xf-icon v-else name="file" :size="16" />
        <span :class="ns.e('name')">{{ file.name }}</span>
        <span v-if="file.status === 'uploading'" :class="ns.e('percent')">{{ file.percent }}%</span>
        <button type="button" :class="ns.e('remove')" aria-label="移除" @click.stop="remove(file)">
          <xf-icon name="close" :size="14" />
        </button>
      </li>
    </ul>
  </div>
</template>
