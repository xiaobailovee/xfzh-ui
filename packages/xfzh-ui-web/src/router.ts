import { createRouter, createWebHistory } from 'vue-router'
import DocLayout from './layouts/DocLayout.vue'

export const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return false
  },
  routes: [
    {
      path: '/playground',
      component: () => import('./pages/PlaygroundPage.vue'),
    },
    {
      path: '/',
      component: DocLayout,
      children: [
        { path: '', name: 'home', component: () => import('./pages/HomePage.vue') },
        { path: 'guide/intro', component: () => import('./pages/guide/IntroPage.vue') },
        { path: 'guide/install', component: () => import('./pages/guide/InstallPage.vue') },
        { path: 'guide/quickstart', component: () => import('./pages/guide/QuickstartPage.vue') },
        { path: 'guide/theme', component: () => import('./pages/guide/ThemePage.vue') },
        { path: 'guide/dark', component: () => import('./pages/guide/DarkPage.vue') },
        { path: 'guide/convention', component: () => import('./pages/guide/ConventionPage.vue') },
        { path: 'theme/tokens', component: () => import('./pages/ThemeTokensPage.vue') },
        { path: 'changelog', component: () => import('./pages/ChangelogPage.vue') },
        { path: 'components/:name', component: () => import('./pages/ComponentPage.vue') },
      ],
    },
  ],
})
