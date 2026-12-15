<script setup lang="ts">
import { RouterLink, RouterView, useRouter } from "vue-router"
import { token, logout } from "./auth"

const router = useRouter()

function seDeconnecter() {
  logout()
  router.push({ name: "login" })
} 
</script>

<template>
  <nav>
    <RouterLink to="/">Accueil</RouterLink> |
    <template v-if="token">
      <RouterLink to="/admin">Admin</RouterLink> |
      <button @click="seDeconnecter">Déconnexion</button>
    </template>

    <template v-else>
      <RouterLink to="/login">Connexion</RouterLink> |
      <RouterLink to="/register">Inscription</RouterLink>
    </template>
  </nav>

  <main>
    <RouterView />
  </main>
</template>