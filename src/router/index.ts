import HomeView from '@/views/HomeView.vue'
import PostsAddView from '@/views/PostsAddView.vue'
import PostsDetailView from '@/views/PostsDetailView.vue'
import PostsEditView from '@/views/PostsEditView.vue'
import PostsView from '@/views/PostsView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/posts', name: 'posts', component: PostsView },
    { path: '/posts/add', name: 'posts-add', component: PostsAddView },
    { path: '/posts/:id', name: 'posts-detail', component: PostsDetailView },
    { path: '/posts/edit/:id', name: 'posts-edit', component: PostsEditView },
  ],
})

export default router