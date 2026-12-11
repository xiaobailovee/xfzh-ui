<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { activeTocId, collectDocToc, docTocVersion, scrollToAnchor, type DocTocItem } from '../outline'

const route = useRoute()
const items = ref<DocTocItem[]>([])
const active = ref('')
let frame = 0
let pinned = false

function collect() {
  items.value = collectDocToc(document.querySelector('.doc-page'))
  if (!pinned) syncActive()
}

function syncActive() {
  if (!items.value.length) return
  active.value = activeTocId(items.value)
}

function onScroll() {
  if (pinned) return
  if (frame) return
  frame = window.requestAnimationFrame(() => {
    frame = 0
    syncActive()
  })
}

function unpin() {
  pinned = false
}

function jump(id: string) {
  pinned = true
  active.value = id
  scrollToAnchor(id)
}

watch(
  () => route.path,
  () => {
    pinned = false
    nextTick(collect)
  },
)

// Panels that swap content without a navigation (e.g. changelog tabs) bump this.
watch(docTocVersion, () => {
  pinned = false
  nextTick(collect)
})

onMounted(() => {
  nextTick(collect)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('wheel', unpin, { passive: true })
  window.addEventListener('touchmove', unpin, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('wheel', unpin)
  window.removeEventListener('touchmove', unpin)
  if (frame) window.cancelAnimationFrame(frame)
})
</script>

<template>
  <nav v-if="items.length" class="doc-toc" aria-label="本页目录">
    <p class="doc-toc__label">目录</p>
    <a
      v-for="item in items"
      :key="item.id"
      :href="`#${item.id}`"
      class="doc-toc__link"
      :class="[`is-l${item.level}`, { 'is-active': active === item.id }]"
      @click.prevent="jump(item.id)"
    >
      {{ item.title }}
    </a>
  </nav>
</template>
