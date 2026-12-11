<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { XfBackTop, XfIcon, XfThemeToggle } from '@xfzh/ui'
import { catalogByGroup, findComponent, guideLinks, progress } from '../catalog'
import { useDocTheme } from '../theme'
import DocSearch from '../components/DocSearch.vue'
import DocToc from '../components/DocToc.vue'

const route = useRoute()
const { theme, setTheme } = useDocTheme()
const grouped = catalogByGroup()
const stats = progress()
const open = ref(false)
const openFamilies = ref<Record<string, boolean>>({})

function familyKey(group: string, family: string) {
  return `${group}/${family}`
}

function isFamilyOpen(group: string, family: string) {
  const key = familyKey(group, family)
  if (key in openFamilies.value) return openFamilies.value[key]
  return grouped
    .find((entry) => entry.group === group)
    ?.families.find((item) => item.key === family)
    ?.items.some((item) => item.name === route.params.name) ?? false
}

function toggleFamily(group: string, family: string) {
  const key = familyKey(group, family)
  openFamilies.value[key] = !isFamilyOpen(group, family)
}

const currentName = computed(() => String(route.params.name ?? ''))

watch(
  () => route.params.name,
  (name) => {
    const item = findComponent(String(name ?? ''))
    if (!item?.family) return
    openFamilies.value[familyKey(item.group, item.family)] = true
  },
  { immediate: true },
)

function resetScroll() {
  window.scrollTo({ top: 0, left: 0 })
}

const inGuide = computed(() => route.path.startsWith('/guide') || route.path.startsWith('/theme') || route.path === '/changelog')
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
        <router-link to="/playground">Playground</router-link>
      </nav>
      <DocSearch />
      <div class="doc-top__right">
        <span class="doc-progress">{{ stats.done }}/{{ stats.total }}</span>
        <xf-theme-toggle :model-value="theme" transition="circle-click" @update:model-value="setTheme" />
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
          :class="{ 'is-active': inGuide && route.path === link.path }"
          @click="open = false"
        >
          {{ link.title }}
        </router-link>
        <router-link to="/theme/tokens" class="doc-side__link" @click="open = false">设计变量</router-link>
        <router-link to="/changelog" class="doc-side__link" @click="open = false">更新日志</router-link>

        <template v-for="group in grouped" :key="group.group">
          <p class="doc-side__label">{{ group.group }}</p>
          <div
            v-for="family in group.families"
            :key="family.key"
            class="doc-side__family"
            :class="{ 'is-open': isFamilyOpen(group.group, family.key) }"
          >
            <button
              type="button"
              class="doc-side__fold"
              :class="{ 'is-open': isFamilyOpen(group.group, family.key) }"
              :aria-expanded="isFamilyOpen(group.group, family.key)"
              @click="toggleFamily(group.group, family.key)"
            >
              <xf-icon name="chevron-right" :size="12" />
              <span>{{ family.title }}</span>
              <small>{{ family.items.length }}</small>
            </button>
            <!--
              Stays mounted so the height can animate: the outer grid goes 0fr → 1fr and
              the inner box clips. v-show cannot animate, and v-if would remount every
              link on each toggle.
            -->
            <div class="doc-side__children">
              <div class="doc-side__children-inner">
                <router-link
                  v-for="item in family.items"
                  :key="item.name"
                  :to="`/components/${item.name}`"
                  class="doc-side__link is-child"
                  :class="{ 'is-active': currentName === item.name }"
                  @click="open = false"
                >
                  <span>{{ item.titleZh }}</span>
                  <small>{{ item.title }}</small>
                </router-link>
              </div>
            </div>
          </div>
          <router-link
            v-for="item in group.items"
            :key="item.name"
            :to="`/components/${item.name}`"
            class="doc-side__link"
            :class="{ 'is-active': currentName === item.name }"
            @click="open = false"
          >
            <span>{{ item.titleZh }}</span>
            <small>{{ item.title }}</small>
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
        <footer class="doc-foot">
          <p>溪浮札痕 UI · XF</p>
          <p>
            开源协议：MIT ·
            <a href="https://github.com/xiaobailovee/xfzh-ui" target="_blank" rel="noreferrer">GitHub</a>
          </p>
          <p>联系方式：<a href="mailto:2876848328@qq.com">2876848328@qq.com</a></p>
          <p>文档站示例图片来源于网络，如涉及侵权请及时联系删除。</p>
          <p>线性图标整理自开源图标路径，仅作组件演示使用。</p>
        </footer>
      </main>
    </div>
    <xf-back-top />
  </div>
</template>
