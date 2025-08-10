import { createWebHistory, createMemoryHistory, createRouter } from 'vue-router'

import index from './pages/index.vue'
import category from './pages/category.vue'

const routes = [
  { path: '/', component: index, name: 'index' },
  { path: '/category/:categorySlug/:subcategorySlug?', component: category,  name: 'category', props: true  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router