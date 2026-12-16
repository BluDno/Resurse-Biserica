import { createRouter, createWebHashHistory } from 'vue-router'
import { currentUser } from './auth.js'
import CatalogView from './views/CatalogView.vue'
import LoginView from './views/LoginView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: CatalogView },
    { path: '/login', component: LoginView },
  ],
})

router.beforeEach((to) => {
  if (!currentUser.value && to.path !== '/login') return '/login'
})

export default router
