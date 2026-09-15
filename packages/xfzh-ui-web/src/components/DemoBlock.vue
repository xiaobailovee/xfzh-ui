<script setup lang="ts">
import { computed, ref } from 'vue'
import { XfIcon } from 'xfzh-ui-vue'
import { tocId } from '../outline'

const props = defineProps<{
  title: string
  source: string
}>()

const anchor = computed(() => tocId(props.title))

const open = ref(false)
const copied = ref(false)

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
      <h3>{{ title }}</h3>
      <div class="doc-demo__actions">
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
    <pre v-if="open" class="doc-demo__source"><code>{{ source }}</code></pre>
  </section>
</template>
