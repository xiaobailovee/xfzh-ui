<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { XfIcon } from '@xfzh/ui'
import { tocId } from '../outline'
import { highlightCode } from '../highlight'
import { playgroundHref } from '../playground'

const props = defineProps<{
  title: string
  source: string
  desc?: string
}>()

const route = useRoute()
const anchor = computed(() => tocId(props.title))
const highlighted = computed(() => highlightCode(props.source))
const open = ref(false)
const copied = ref(false)
const playground = computed(() => playgroundHref(props.source, `${route.fullPath}#${anchor.value}`))

async function copy() {
  await navigator.clipboard.writeText(props.source)
  copied.value = true
  window.setTimeout(() => {
    copied.value = false
  }, 1600)
}
</script>

<template>
  <section
    :id="anchor"
    class="doc-demo"
    data-doc-toc
    :data-toc-title="title"
    data-toc-level="2"
  >
    <header class="doc-demo__head">
      <div class="doc-demo__heading">
        <h3>{{ title }}</h3>
        <p v-if="desc" class="doc-demo__desc">{{ desc }}</p>
      </div>
      <div class="doc-demo__actions">
        <a class="doc-demo__play" :href="playground" target="_blank" rel="noreferrer" title="在 Playground 中打开" aria-label="在 Playground 中打开">
          <xf-icon name="flask" :size="14" />
        </a>
        <button type="button" @click="copy">
          <xf-icon :name="copied ? 'check' : 'copy'" :size="14" />
          {{ copied ? '已复制' : '复制' }}
        </button>
        <button type="button" @click="open = !open">
          <xf-icon name="code" :size="14" />
          {{ open ? '收起' : '源码' }}
        </button>
      </div>
    </header>
    <div class="doc-demo__stage">
      <slot />
    </div>
    <pre v-if="open" class="doc-demo__source"><code v-html="highlighted" /></pre>
  </section>
</template>
