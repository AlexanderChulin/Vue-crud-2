<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  id: number
  name: string
  color: 'red' | 'green'
  disabled?: boolean
}>()

const emit = defineEmits<{
  update: [id: number, color: 'red' | 'green']
  delete: [id: number]
}>()

const imageLabel = computed(() => (props.color === 'red' ? 'Rojo' : 'Verde'))

function handleUpdate(event: Event) {
  const target = event.target as HTMLSelectElement | null
  if (!target) {
    return
  }

  emit('update', props.id, target.value as 'red' | 'green')
}

function handleDelete() {
  emit('delete', props.id)
}
</script>

<template>
  <article class="crud-card" :class="color">
    <div class="crud-avatar">
      <span>{{ imageLabel }}</span>
    </div>

    <div class="crud-body">
      <h3>Name: {{ name }}</h3>

      <label class="select-label">
        <span>Color</span>
        <select :value="color" :disabled="disabled" @change="handleUpdate">
          <option value="red">Red</option>
          <option value="green">Green</option>
        </select>
      </label>

      <button class="button button-danger" type="button" :disabled="disabled" @click="handleDelete">
        Delete
      </button>
    </div>
  </article>
</template>