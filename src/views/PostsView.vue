<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import PostRow from '@/components/PostRow.vue'

export type Post = {
  id: number
  title: string
  description: string
}

const apiUrl = 'http://localhost:3001/posts'
const posts = ref<Post[]>([])
const loading = ref(false)
const errorMessage = ref('')

async function loadPosts() {
  loading.value = true
  errorMessage.value = ''

  try {
    const response = await fetch(apiUrl)
    if (!response.ok) {
      throw new Error('No se pudo cargar la lista')
    }
    posts.value = await response.json()
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Error desconocido'
  } finally {
    loading.value = false
  }
}

async function deletePost(postId: number) {
  if (!window.confirm('¿Quieres eliminar este post?')) {
    return
  }

  errorMessage.value = ''

  try {
    const response = await fetch(`${apiUrl}/${postId}`, { method: 'DELETE' })
    if (!response.ok) {
      throw new Error('No se pudo eliminar el post')
    }
    await loadPosts()
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Error desconocido'
  }
}

onMounted(loadPosts)
</script>

<template>
  <main class="layout">
    <header class="topbar">
      <div>
        <p class="eyebrow">CRUD con Vue</p>
        <h1>Posts</h1>
      </div>
      <div class="actions">
        <RouterLink class="button button-secondary" to="/">Inicio</RouterLink>
        <RouterLink class="button button-primary" to="/posts/add">Agregar post</RouterLink>
      </div>
    </header>

    <p v-if="errorMessage" class="feedback feedback-error">{{ errorMessage }}</p>
    <p v-else-if="loading" class="feedback">Cargando posts...</p>

    <section class="panel">
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <PostRow v-for="post in posts" :key="post.id" :post="post" @delete="deletePost" />
          <tr v-if="!loading && posts.length === 0">
            <td colspan="4">No hay registros todavía.</td>
          </tr>
        </tbody>
      </table>
    </section>
  </main>
</template>