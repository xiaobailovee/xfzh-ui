<script setup lang="ts">
import { computed, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { useFormControl } from '../form/useFormControl'
import type { XfTransferItem, XfTransferProps } from './transfer'

defineOptions({ name: 'XfTransfer' })

const props = withDefaults(defineProps<XfTransferProps>(), {
  modelValue: () => [],
  data: () => [],
  titles: () => ['可选项', '已选项'],
  filterPlaceholder: '搜索',
})

const emit = defineEmits<{
  'update:modelValue': [value: Array<string | number>]
  change: [value: Array<string | number>, direction: 'left' | 'right', moved: Array<string | number>]
}>()

const ns = useNamespace('transfer')
const { disabled, notify } = useFormControl(props)
const leftQuery = ref('')
const rightQuery = ref('')
const leftChecked = ref<Array<string | number>>([])
const rightChecked = ref<Array<string | number>>([])

const target = computed(() => new Set(props.modelValue))
const source = computed(() => props.data.filter((item) => !target.value.has(item.key)))
const chosen = computed(() => props.modelValue.map((key) => props.data.find((item) => item.key === key)).filter((item): item is XfTransferItem => !!item))

function match(list: XfTransferItem[], query: string) {
  const keyword = query.trim().toLowerCase()
  if (!keyword) return list
  return list.filter((item) => item.label.toLowerCase().includes(keyword) || item.description?.toLowerCase().includes(keyword))
}

const leftList = computed(() => match(source.value, leftQuery.value))
const rightList = computed(() => match(chosen.value, rightQuery.value))

function toggle(bucket: 'left' | 'right', key: string | number, itemDisabled?: boolean) {
  if (disabled.value || itemDisabled) return
  const box = bucket === 'left' ? leftChecked : rightChecked
  box.value = box.value.includes(key) ? box.value.filter((item) => item !== key) : [...box.value, key]
}

function move(direction: 'left' | 'right') {
  if (disabled.value) return
  if (direction === 'right') {
    const moved = leftChecked.value.filter((key) => source.value.some((item) => item.key === key && !item.disabled))
    const next = [...props.modelValue, ...moved]
    leftChecked.value = []
    emit('update:modelValue', next)
    emit('change', next, 'right', moved)
  } else {
    const moved = rightChecked.value
    const next = props.modelValue.filter((key) => !moved.includes(key))
    rightChecked.value = []
    emit('update:modelValue', next)
    emit('change', next, 'left', moved)
  }
  notify('change')
}

const classes = computed(() => [ns.b(), ns.is('disabled', disabled.value)])
</script>

<template>
  <div :class="classes">
    <section :class="ns.e('panel')">
      <header :class="ns.e('head')">
        <span>{{ titles[0] }}</span>
        <span>{{ leftChecked.length }}/{{ source.length }}</span>
      </header>
      <input v-if="showSearch" v-model="leftQuery" :class="ns.e('search')" :placeholder="filterPlaceholder" :disabled="disabled" />
      <ul :class="ns.e('list')">
        <li v-for="item in leftList" :key="item.key">
          <button type="button" :class="[ns.e('item'), ns.is('checked', leftChecked.includes(item.key))]" :disabled="disabled || item.disabled" @click="toggle('left', item.key, item.disabled)">
            <span>{{ item.label }}</span>
            <small v-if="item.description">{{ item.description }}</small>
          </button>
        </li>
        <li v-if="!leftList.length" :class="ns.e('empty')">无数据</li>
      </ul>
    </section>
    <div :class="ns.e('ops')">
      <button type="button" :disabled="disabled || !leftChecked.length" aria-label="移到右侧" @click="move('right')">
        <xf-icon name="chevron-right" :size="16" />
      </button>
      <button v-if="!oneWay" type="button" :disabled="disabled || !rightChecked.length" aria-label="移到左侧" @click="move('left')">
        <xf-icon name="chevron-left" :size="16" />
      </button>
    </div>
    <section :class="ns.e('panel')">
      <header :class="ns.e('head')">
        <span>{{ titles[1] }}</span>
        <span>{{ rightChecked.length }}/{{ chosen.length }}</span>
      </header>
      <input v-if="showSearch" v-model="rightQuery" :class="ns.e('search')" :placeholder="filterPlaceholder" :disabled="disabled" />
      <ul :class="ns.e('list')">
        <li v-for="item in rightList" :key="item.key">
          <button type="button" :class="[ns.e('item'), ns.is('checked', rightChecked.includes(item.key))]" :disabled="disabled || item.disabled || oneWay" @click="toggle('right', item.key, item.disabled)">
            <span>{{ item.label }}</span>
            <small v-if="item.description">{{ item.description }}</small>
          </button>
        </li>
        <li v-if="!rightList.length" :class="ns.e('empty')">无数据</li>
      </ul>
    </section>
  </div>
</template>
