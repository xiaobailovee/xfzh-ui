<script setup lang="ts">
import { computed, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { renderMarkdown, type XfMarkdownViewerProps } from './markdown'

defineOptions({ name: 'XfMarkdownViewer' })

const props = withDefaults(defineProps<XfMarkdownViewerProps>(), {
  source: '',
  breaks: true,
  highlight: true,
  codeHeader: true,
})

const emit = defineEmits<{
  copy: [code: string]
  headingClick: [id: string]
}>()

const ns = useNamespace('markdown')
const rootRef = ref<HTMLElement | null>(null)

const html = computed(() =>
  renderMarkdown(props.source ?? '', {
    breaks: props.breaks,
    highlight: props.highlight,
    codeHeader: props.codeHeader,
  }),
)

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand?.('copy') ?? false
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

function onClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  if (!target) return
  const copyButton = target.closest<HTMLButtonElement>('[data-xf-md-copy]')
  if (copyButton) {
    const code = copyButton.closest('.xf-md-code')?.querySelector('code')?.textContent ?? ''
    void copyText(code).then((ok) => {
      if (!ok) return
      emit('copy', code)
      const original = copyButton.textContent
      copyButton.textContent = '已复制'
      setTimeout(() => {
        copyButton.textContent = original || '复制'
      }, 1500)
    })
    return
  }
  const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]')
  if (anchor) {
    const id = decodeURIComponent(anchor.getAttribute('href')?.slice(1) ?? '')
    if (id) emit('headingClick', id)
  }
}

defineExpose({
  /** 渲染后的 HTML，便于外部复用或测试 */
  html,
  rootRef,
})
</script>

<template>
  <div ref="rootRef" :class="ns.b()" @click="onClick">
    <div :class="ns.e('content')" v-html="html" />
  </div>
</template>
