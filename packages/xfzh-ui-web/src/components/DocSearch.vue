<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { XfIcon } from 'xfzh-ui-vue'
import { catalog, guideLinks } from '../catalog'

type Seg = { text: string; hit: boolean }

interface Suggestion {
  path: string
  group: string
  title: string
  zhParts: Seg[]
  enParts: Seg[]
}

const extraPages = [
  { path: '/theme/tokens', titleZh: '设计变量', title: 'Token', group: '指南' },
  { path: '/changelog', titleZh: '更新日志', title: 'Changelog', group: '指南' },
  { path: '/playground', titleZh: 'Playground', title: 'Playground', group: '指南' },
]

function splitMatch(text: string, q: string): Seg[] {
  if (!text) return []
  if (!q) return [{ text, hit: false }]
  const needle = q.toLowerCase()
  const parts: Seg[] = []
  let rest = text
  let restLower = text.toLowerCase()
  while (rest) {
    const i = restLower.indexOf(needle)
    if (i < 0) {
      parts.push({ text: rest, hit: false })
      break
    }
    if (i > 0) parts.push({ text: rest.slice(0, i), hit: false })
    parts.push({ text: rest.slice(i, i + needle.length), hit: true })
    rest = rest.slice(i + needle.length)
    restLower = restLower.slice(i + needle.length)
  }
  return parts
}

const router = useRouter()
const keyword = ref('')
const open = ref(false)
const active = ref(0)
const root = ref<HTMLElement | null>(null)

const query = computed(() => keyword.value.trim())

const suggestions = computed((): Suggestion[] => {
  const q = query.value
  if (!q) return []
  const ql = q.toLowerCase()
  const hits: Suggestion[] = []

  for (const link of guideLinks) {
    if (link.title.toLowerCase().includes(ql) || link.path.toLowerCase().includes(ql)) {
      hits.push({
        path: link.path,
        group: '指南',
        title: '',
        zhParts: splitMatch(link.title, q),
        enParts: [],
      })
    }
  }

  for (const page of extraPages) {
    if (`${page.titleZh} ${page.title}`.toLowerCase().includes(ql)) {
      hits.push({
        path: page.path,
        group: page.group,
        title: page.title,
        zhParts: splitMatch(page.titleZh, q),
        enParts: splitMatch(page.title, q),
      })
    }
  }

  for (const item of catalog) {
    const hay = `${item.titleZh} ${item.title} ${item.name} ${item.group} ${item.description}`.toLowerCase()
    if (!hay.includes(ql)) continue
    hits.push({
      path: `/components/${item.name}`,
      group: item.group,
      title: item.title,
      zhParts: splitMatch(item.titleZh, q),
      enParts: splitMatch(item.title, q),
    })
  }

  return hits.slice(0, 12)
})

const showPanel = computed(() => open.value && query.value.length > 0)

watch(keyword, (value) => {
  if (value.trim()) open.value = true
})

watch(suggestions, () => {
  active.value = 0
})

function onFocus() {
  open.value = true
}

function onFocusOut(event: FocusEvent) {
  const next = event.relatedTarget as Node | null
  if (root.value?.contains(next)) return
  open.value = false
}

function go(item: Suggestion) {
  router.push(item.path)
  keyword.value = ''
  open.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (!showPanel.value) return
  const total = suggestions.value.length
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (!total) return
    active.value = (active.value + 1) % total
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (!total) return
    active.value = (active.value - 1 + total) % total
  } else if (event.key === 'Enter') {
    const item = suggestions.value[active.value]
    if (item) {
      event.preventDefault()
      go(item)
    }
  } else if (event.key === 'Escape') {
    open.value = false
  }
}
</script>

<template>
  <div ref="root" class="doc-search" @focusout="onFocusOut">
    <xf-icon name="search" :size="14" />
    <input
      v-model="keyword"
      type="search"
      placeholder="搜索组件"
      autocomplete="off"
      role="combobox"
      aria-autocomplete="list"
      aria-controls="doc-search-list"
      :aria-expanded="showPanel"
      @focus="onFocus"
      @keydown="onKeydown"
    />
    <div v-if="showPanel" id="doc-search-list" class="doc-search__panel" role="listbox">
      <p v-if="!suggestions.length" class="doc-search__empty">
        <xf-icon name="search" :size="22" />
        <span>没有找到「{{ query }}」</span>
        <small>试试中文名、英文名或分组</small>
      </p>
      <button
        v-for="(item, index) in suggestions"
        :key="item.path"
        type="button"
        class="doc-search__item"
        :class="{ 'is-active': index === active }"
        role="option"
        :aria-selected="index === active"
        @mousedown.prevent="go(item)"
        @mouseenter="active = index"
      >
        <span class="doc-search__name">
          <template v-for="(seg, i) in item.zhParts" :key="`zh-${i}`">
            <mark v-if="seg.hit">{{ seg.text }}</mark>
            <template v-else>{{ seg.text }}</template>
          </template>
          <template v-if="item.title">
            （<template v-for="(seg, i) in item.enParts" :key="`en-${i}`">
              <mark v-if="seg.hit">{{ seg.text }}</mark>
              <template v-else>{{ seg.text }}</template>
            </template>）
          </template>
        </span>
        <small>{{ item.group }}</small>
      </button>
    </div>
  </div>
</template>
