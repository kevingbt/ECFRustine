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
  <nav
    class="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-slate-200 px-4 py-3 text-sm text-slate-600 sm:px-6">
    <RouterLink to="/" class="hover:text-slate-900" active-class="font-semibold text-slate-900">
      Accueil
    </RouterLink>
    <RouterLink v-if="token" to="/admin" class="hover:text-slate-900" active-class="font-semibold text-slate-900">
      Admin
    </RouterLink>

    <div class="ml-auto flex items-center gap-5">
      <template v-if="token">
        <button @click="seDeconnecter" class="cursor-pointer hover:text-slate-900">Déconnexion</button>
      </template>

      <template v-else>
        <RouterLink to="/login" class="hover:text-slate-900" active-class="font-semibold text-slate-900">
          Connexion
        </RouterLink>
        <RouterLink to="/register" class="hover:text-slate-900" active-class="font-semibold text-slate-900">
          Inscription
        </RouterLink>
      </template>
    </div>
  </nav>

  <main>
    <RouterView />
  </main>
</template>