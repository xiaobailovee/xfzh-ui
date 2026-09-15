<script setup lang="ts">
import type { ApiSection } from '../apis'
import { tocId } from '../outline'

defineProps<{
  sections: ApiSection[]
}>()
</script>

<template>
  <section
    v-for="section in sections"
    :id="tocId(`api-${section.title}`)"
    :key="section.title"
    class="doc-api"
    data-doc-toc
    :data-toc-title="section.title"
    data-toc-level="2"
  >
    <h3>{{ section.title }}</h3>
    <div class="doc-api__wrap">
      <table>
        <thead>
          <tr>
            <th>名称</th>
            <th>说明</th>
            <th>类型</th>
            <th>默认</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in section.rows" :key="row.name">
            <td><code>{{ row.name }}</code></td>
            <td>{{ row.desc }}</td>
            <td><code>{{ row.type }}</code></td>
            <td>{{ row.default ?? '—' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
