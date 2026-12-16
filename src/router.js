import { createRouter, createWebHashHistory } from 'vue-router'
import { currentUser } from './auth.js'
import LoginView from './views/LoginView.vue'
import MainView from './views/MainView.vue'
import SongListView from './views/SongListView.vue'
import CoursesView from './views/CoursesView.vue'
import CourseView from './views/CourseView.vue'
import AccountView from './views/AccountView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/login', component: LoginView, meta: { bare: true } },
    { path: '/', component: MainView },
    { path: '/cantece', component: SongListView, props: { title: 'Cântece', mode: 'songs' } },
    { path: '/tracks', component: SongListView, props: { title: 'Tracks', mode: 'tracks' } },
    { path: '/partituri', component: SongListView, props: { title: 'Partituri', mode: 'sheets' } },
    { path: '/cursuri', component: CoursesView },
    { path: '/cursuri/:id', component: CourseView },
    { path: '/cont', component: AccountView, meta: { plain: true } },
  ],
})

router.beforeEach((to) => {
  if (!currentUser.value && to.path !== '/login') return '/login'
})

export default router
