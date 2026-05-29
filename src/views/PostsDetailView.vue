<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import type { Post } from '@/views/PostsView.vue'

const route = useRoute()
const apiUrl = `http://localhost:3001/posts/${route.params.id}`
const post = ref<Post | null>(null)
const loading = ref(false)
const errorMessage = ref('')

async function loadPost() {
  loading.value = true
  errorMessage.value = ''

  try {
    const response = await fetch(apiUrl)
    if (!response.ok) {
      throw new Error('No se pudo cargar el post')
    }
    post.value = await response.json()
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Error desconocido'
  } finally {
    loading.value = false
  }
}

onMounted(loadPost)
</script>

<template>
  <main class="layout">
    <header class="topbar">
      <div>
        <p class="eyebrow">CRUD con Vue</p>
        <h1>Detalle del post</h1>
      </div>
      <div class="actions">
        <RouterLink class="button button-secondary" to="/posts">Volver</RouterLink>
        <RouterLink v-if="post" class="button button-primary" :to="`/posts/edit/${post.id}`">Editar</RouterLink>
      </div>
    </header>

    <section class="panel">
      <p v-if="loading" class="feedback">Cargando post...</p>
      <p v-else-if="errorMessage" class="feedback feedback-error">{{ errorMessage }}</p>
      <article v-else-if="post" class="detail-card">
        <p class="eyebrow">ID {{ post.id }}</p>
        <h2>{{ post.title }}</h2>
        <p>{{ post.description }}</p>
      </article>
    </section>
  </main>
</template>