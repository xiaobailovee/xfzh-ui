<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { XfBackTop, XfIcon } from 'xfzh-ui-vue'
import { catalogByGroup, guideLinks, progress } from '../catalog'
import { useDocTheme } from '../theme'
import DocSearch from '../components/DocSearch.vue'
import DocToc from '../components/DocToc.vue'

const route = useRoute()
const { resolved, toggle } = useDocTheme()
const grouped = catalogByGroup()
const stats = progress()
const open = ref(false)

function resetScroll() {
  window.scrollTo({ top: 0, left: 0 })
}
</script>

<template>
  <div class="doc-shell">
    <header class="doc-top">
      <button class="doc-top__menu" type="button" aria-label="菜单" @click="open = !open">
        <xf-icon name="menu" />
      </button>
      <router-link to="/" class="doc-brand">
        <span class="doc-brand__mark">溪</span>
        <span>
          <strong>溪浮札痕 UI</strong>
          <small>xfzh · 溪蓝</small>
        </span>
      </router-link>
      <nav class="doc-top__links">
        <router-link to="/guide/intro">指南</router-link>
        <router-link to="/components/button">组件</router-link>
        <router-link to="/theme/tokens">Token</router-link>
      </nav>
      <DocSearch />
      <div class="doc-top__right">
        <span class="doc-progress">{{ stats.done }}/{{ stats.total }}</span>
        <button class="doc-theme" type="button" :aria-label="resolved === 'dark' ? '切换亮色' : '切换暗色'" @click="toggle">
          <xf-icon :name="resolved === 'dark' ? 'sun' : 'moon'" />
        </button>
      </div>
    </header>

    <div class="doc-body">
      <aside class="doc-side" :class="{ 'is-open': open }">
        <p class="doc-side__label">指南</p>
        <router-link
          v-for="link in guideLinks"
          :key="link.path"
          :to="link.path"
          class="doc-side__link"
          @click="open = false"
        >
          {{ link.title }}
        </router-link>
        <router-link to="/theme/tokens" class="doc-side__link" @click="open = false">设计变量</router-link>
        <router-link to="/changelog" class="doc-side__link" @click="open = false">更新日志</router-link>

        <template v-for="group in grouped" :key="group.group">
          <p class="doc-side__label">{{ group.group }}</p>
          <router-link
            v-for="item in group.items"
            :key="item.name"
            :to="`/components/${item.name}`"
            class="doc-side__link"
            :class="{ 'is-active': route.params.name === item.name }"
            @click="open = false"
          >
            <span>{{ item.titleZh }}</span>
            <small>{{ item.title }}</small>
            <i class="doc-dot" :class="`is-${item.status}`" />
          </router-link>
        </template>
      </aside>

      <main class="doc-main">
        <router-view v-slot="{ Component, route: viewRoute }">
          <transition name="doc-page" mode="out-in" @after-leave="resetScroll">
            <div :key="viewRoute.path" class="doc-page">
              <component :is="Component" />
              <DocToc />
            </div>
          </transition>
        </router-view>
        <footer class="doc-foot">溪浮札痕 UI · 溪蓝主题 · XF</footer>
      </main>
    </div>
    <xf-back-top />
  </div>
</template>
