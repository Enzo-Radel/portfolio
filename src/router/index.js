import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Home,
            meta: { title: 'Início' }
        }
    ]
})

router.beforeEach((to, _from, next) => {
    document.title = to.meta.title ? `${to.meta.title} | Enzo Radel` : 'Enzo Radel'
    next()
})

export default router
