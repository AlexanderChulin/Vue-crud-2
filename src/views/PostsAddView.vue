<script setup lang="ts">
import { reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const router = useRouter()
const apiUrl = 'http://localhost:3001/posts'
const saving = ref(false)
const errorMessage = ref('')
const form = reactive({
  title: '',
  description: '',
})

async function handleSubmit() {
  if (!form.title.trim() || !form.description.trim()) {
    errorMessage.value = 'Título y descripción son obligatorios'
    return
  }

  saving.value = true
  errorMessage.value = ''

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: form.title.trim(),
        description: form.description.trim(),
      }),
    })

    if (!response.ok) {
      throw new Error('No se pudo crear el post')
    }

    await router.push('/posts')
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Error desconocido'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <main class="layout form-page">
    <header class="topbar">
      <div>
        <p class="eyebrow">CRUD con Vue</p>
        <h1>Agregar post</h1>
      </div>
      <RouterLink class="button button-secondary" to="/posts">Volver</RouterLink>
    </header>

    <section class="panel">
      <form class="form" @submit.prevent="handleSubmit">
        <label>
          <span>Título</span>
          <input v-model="form.title" type="text" placeholder="Título del post" />
        </label>

        <label>
          <span>Descripción</span>
          <textarea v-model="form.description" rows="5" placeholder="Descripción del post" />
        </label>

        <p v-if="errorMessage" class="feedback feedback-error">{{ errorMessage }}</p>

        <div class="actions">
          <button class="button button-primary" type="submit" :disabled="saving">Crear</button>
        </div>
      </form>
    </section>
  </main>
</template>