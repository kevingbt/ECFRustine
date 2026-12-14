<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router"
</script>

<template>
  <nav>
    <RouterLink to="/">Accueil</RouterLink> |
    <RouterLink to="/login">Connexion</RouterLink> |
    <RouterLink to="/admin">Admin</RouterLink>
  </nav>

  <main>
    <RouterView />
  </main>
</template>