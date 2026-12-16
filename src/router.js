import { createRouter, createWebHashHistory } from 'vue-router'
import { currentUser } from './auth.js'
import CatalogView from './views/CatalogView.vue'
import LoginView from './views/LoginView.vue'
import SongsView from './views/SongsView.vue'
import SongView from './views/SongView.vue'
import CartView from './views/CartView.vue'
import MyResourcesView from './views/MyResourcesView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: CatalogView },
    { path: '/login', component: LoginView },
    { path: '/songs', component: SongsView },
    { path: '/songs/:id', component: SongView },
    { path: '/cart', component: CartView },
    { path: '/my-resources', component: MyResourcesView },
  ],
})

router.beforeEach((to) => {
  if (!currentUser.value && to.path !== '/login') return '/login'
})

export default router
