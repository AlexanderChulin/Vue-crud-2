<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <main class="hero">
    <section class="hero-card">
      <p class="eyebrow">Vue + TypeScript + JSON Server</p>
      <h1>CRUD en Docker con crud-2</h1>
      <p class="lead">
        La estructura está separada en home, listado, detalle, creación y edición, usando db.json como fuente local.
      </p>
      <div class="actions">
        <RouterLink class="button button-primary" to="/posts">Ver posts</RouterLink>
        <RouterLink class="button button-secondary" to="/posts/add">Nuevo post</RouterLink>
      </div>
    </section>
  </main>
</template>