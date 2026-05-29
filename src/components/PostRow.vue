<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Post } from '@/views/PostsView.vue'

defineProps<{
  post: Post
}>()

defineEmits<{
  delete: [postId: number]
}>()
</script>

<template>
  <tr>
    <td>{{ post.id }}</td>
    <td>{{ post.title }}</td>
    <td>{{ post.description }}</td>
    <td class="row-actions">
      <RouterLink class="button button-secondary" :to="`/posts/${post.id}`">Ver</RouterLink>
      <RouterLink class="button button-primary" :to="`/posts/edit/${post.id}`">Editar</RouterLink>
      <button class="button button-danger" type="button" @click="$emit('delete', post.id)">Eliminar</button>
    </td>
  </tr>
</template>