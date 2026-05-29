<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import axios from 'axios'
import CrudComponent from '@/components/CrudComponent.vue'

type Crud = {
  id: number
  name: string
  color: 'red' | 'green'
}

function createCrud(crud: Crud) {
  return {
    id: crud.id,
    name: crud.name || 'Unnamed',
    color: crud.color,
  }
}

function createCrudName() {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz'
  return Array.from({ length: 8 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('')
}

const apiUrl = 'http://localhost:3001/cruds'
const cruds = ref<Crud[]>([])
const mute = ref(false)
const loading = ref(false)
const errorMessage = ref('')
const pendingMessage = computed(() => (loading.value ? 'Cargando cruds...' : ''))
const overlayClass = computed(() => (mute.value ? 'on' : ''))

watch(mute, (value) => {
  const muteElement = document.getElementById('mute')
  if (muteElement) {
    muteElement.className = value ? 'on' : ''
  }
})

async function read() {
  loading.value = true
  errorMessage.value = ''

  try {
    const { data } = await axios.get<Crud[]>(apiUrl)
    cruds.value = data.map(createCrud)
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'No se pudieron cargar los cruds'
  } finally {
    loading.value = false
  }
}

async function create() {
  mute.value = true
  errorMessage.value = ''

  try {
    const { data } = await axios.post<Crud>(apiUrl, {
      name: createCrudName(),
      color: Math.random() > 0.5 ? 'red' : 'green',
    })
    cruds.value.push(createCrud(data))
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'No se pudo crear el crud'
  } finally {
    mute.value = false
  }
}

async function update(id: number, color: Crud['color']) {
  mute.value = true
  errorMessage.value = ''

  try {
    await axios.put(`${apiUrl}/${id}`, { color })
    const crud = cruds.value.find((entry) => entry.id === id)
    if (crud) {
      crud.color = color
    }
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'No se pudo actualizar el crud'
  } finally {
    mute.value = false
  }
}

async function del(id: number) {
  mute.value = true
  errorMessage.value = ''

  try {
    await axios.delete(`${apiUrl}/${id}`)
    const index = cruds.value.findIndex((crud) => crud.id === id)
    if (index !== -1) {
      cruds.value.splice(index, 1)
    }
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'No se pudo eliminar el crud'
  } finally {
    mute.value = false
  }
}

onMounted(read)
</script>

<template>
  <div class="app-shell">
    <div id="mute" :class="overlayClass"></div>

    <main id="app-content" class="app-card">
      <header class="heading">
        <div>
          <h1>Cruds</h1>
        </div>

        <button class="button button-primary" type="button" :disabled="mute" @click="create">
          Add
        </button>
      </header>

      <p v-if="errorMessage" class="feedback feedback-error">{{ errorMessage }}</p>
      <p v-else-if="pendingMessage" class="feedback">{{ pendingMessage }}</p>

      <section class="crud-list">
        <CrudComponent
          v-for="crud in cruds"
          :key="crud.id"
          v-bind="crud"
          :disabled="mute"
          @update="update"
          @delete="del"
        />
      </section>

      <p v-if="!loading && cruds.length === 0" class="empty-state">
        Aún no hay cruds. Pulsa Add para crear el primero.
      </p>
    </main>
  </div>
</template>