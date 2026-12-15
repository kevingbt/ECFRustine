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
  <form @submit.prevent="submit">
    <h1>Connexion - Rustine</h1>
    <input v-model="email" type="email" placeholder="Email" required />
    <input v-model="mdp" type="password" placeholder="Mot de passe" required />
    <p v-if="error">{{ error }}</p>
    <button type="submit">Se connecter</button>
    <RouterLink to="/register">Créer un compte</RouterLink>
  </form>
</template>