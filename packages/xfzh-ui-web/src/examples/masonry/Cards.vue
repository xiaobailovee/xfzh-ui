<script setup lang="ts">
import { XfCard, XfMasonry, XfTag } from '@xfzh/ui'
import type { XfMasonryItem } from '@xfzh/ui'

const notes = [
  { title: '晨间札记', tag: '随笔', text: '窗外的雨下了一夜，瓦檐上的水滴声格外清晰。', tint: 'a' },
  { title: '读书清单', tag: '书单', text: '本月读完三本：山河故人、冬牧场、人间草木。', tint: 'b' },
  { title: '配色记录', tag: '设计', text: '溪蓝与宣纸的搭配', tint: 'c' },
  { title: '路线备忘', tag: '出行', text: '周末去城南的旧书店，顺路在一家老茶馆坐坐。这家茶馆开在巷子深处，木门斑驳，院子里有棵很老的槐树。', tint: 'd' },
  { title: '待办', tag: '提醒', text: '整理相册、回信、续借图书。', tint: 'a' },
  { title: '摘抄', tag: '文字', text: '山不厌高，海不厌深。', tint: 'b' },
]

const items: XfMasonryItem[] = notes.map((note) => ({
  key: note.title,
  data: note,
}))
</script>

<template>
  <xf-masonry :columns="3" :gutter="12" :items="items">
    <template #default="{ item, column }">
      <xf-card class="note" :class="`note--${item.data.tint}`">
        <div class="note__head">
          <strong>{{ item.data.title }}</strong>
          <xf-tag size="sm" round>{{ item.data.tag }}</xf-tag>
        </div>
        <p class="note__text">{{ item.data.text }}</p>
        <small class="note__foot">第 {{ column + 1 }} 列</small>
      </xf-card>
    </template>
  </xf-masonry>
</template>

<style scoped>
.note {
  height: 100%;
}

.note--a {
  background: color-mix(in srgb, var(--xf-color-primary) 8%, var(--xf-color-bg-elevated));
}

.note--b {
  background: color-mix(in srgb, var(--xf-color-accent) 8%, var(--xf-color-bg-elevated));
}

.note--c {
  background: color-mix(in srgb, var(--xf-color-info) 8%, var(--xf-color-bg-elevated));
}

.note--d {
  background: color-mix(in srgb, var(--xf-color-success) 8%, var(--xf-color-bg-elevated));
}

.note__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.note__text {
  margin: 0 0 10px;
  color: var(--xf-color-text-secondary);
  font-size: 13px;
  line-height: 1.6;
}

.note__foot {
  color: var(--xf-color-text-tertiary);
  font-size: 12px;
}
</style>
