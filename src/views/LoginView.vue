<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"
import { login } from "../auth"

const router = useRouter()
const email = ref("")
const mdp = ref("")
const error = ref("")

async function submit() {
  error.value = ""
  try {
    await login(email.value, mdp.value)
    router.push("/")
  } catch (e) {
    error.value = (e as Error).message
  }
}
</script>

<template>
  <form @submit.prevent="submit" class="mx-auto mt-10 flex max-w-sm flex-col gap-4 px-4">
    <h1 class="text-2xl font-bold text-slate-900">Connexion - Rustine</h1>

    <input v-model="email" type="email" placeholder="Email" required
      class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900" />
    <input v-model="mdp" type="password" placeholder="Mot de passe" required
      class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900" />

    <p v-if="error" class="rounded-lg bg-red-50 p-3 text-sm text-red-700">{{ error }}</p>

    <button type="submit" class="cursor-pointer rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white ">
      Se connecter
    </button>

    <RouterLink to="/register" class="text-center text-sm text-emerald-700 hover:underline">
      Créer un compte
    </RouterLink>
  </form>
</template>