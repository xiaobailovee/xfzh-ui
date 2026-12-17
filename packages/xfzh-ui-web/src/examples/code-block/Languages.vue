<script setup lang="ts">
import { CODE_LANGUAGES } from '@xfzh/ui'
</script>

<template>
  <div class="lang-grid">
    <div v-for="item in CODE_LANGUAGES" :key="item.label" class="lang-item">
      <span class="lang-chip" :style="{ '--lang-color': `var(--xf-code-${item.label})` }">{{ item.label }}</span>
      <span class="lang-aliases">{{ item.aliases.length ? item.aliases.join(' / ') : '—' }}</span>
    </div>
  </div>
</template>

<style scoped>
.lang-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 8px 12px;
}
.lang-item {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 8px 10px;
  border: 1px solid var(--xf-color-border);
  border-radius: var(--xf-radius-s);
  background: var(--xf-color-bg-muted);
}
.lang-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  padding: 1px 7px;
  border-radius: var(--xf-radius-full);
  background: color-mix(in srgb, var(--lang-color) 12%, transparent);
  color: var(--lang-color);
  font-family: var(--xf-font-mono);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: 0.02em;
}
.lang-chip::before {
  content: '';
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
}
.lang-aliases {
  overflow: hidden;
  color: var(--xf-color-text-tertiary);
  font-family: var(--xf-font-mono);
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
