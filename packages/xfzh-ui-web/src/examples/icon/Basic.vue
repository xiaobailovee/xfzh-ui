<script setup lang="ts">
import { XfIcon, XfTooltip, message } from 'xfzh-ui-vue'
import { iconGroups } from 'xfzh-icons'
import { tocId } from '../../outline'

async function copyName(name: string) {
  await navigator.clipboard.writeText(name)
  message.success(`已复制 ${name}`)
}
</script>

<template>
  <div class="doc-icon-groups">
    <section
      v-for="group in iconGroups"
      :id="tocId(`icon-${group.group}`)"
      :key="group.group"
      class="doc-icon-group"
      data-doc-toc
      :data-toc-title="group.group"
      data-toc-level="3"
    >
      <h4>{{ group.group }} · {{ group.names.length }}</h4>
      <div class="doc-icon-grid">
        <xf-tooltip v-for="name in group.names" :key="name" :content="name">
          <button type="button" class="doc-icon-cell" @click="copyName(name)">
            <xf-icon :name="name" :size="22" />
            <span>{{ name }}</span>
          </button>
        </xf-tooltip>
      </div>
    </section>
  </div>
</template>
