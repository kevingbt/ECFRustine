<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"
import { login, register } from "../auth"

const router = useRouter()
const email = ref("")
const mdp = ref("")
const error = ref("")
const loading = ref(false)

async function submit() {
    if (loading.value) return
    loading.value = true
    error.value = ""
    try {
        await register(email.value, mdp.value)
        await login(email.value, mdp.value)
        router.push("/")
    } catch (e) {
        error.value = (e as Error).message
    } finally {
        loading.value = false
    }
}
</script>

<template>
    <form @submit.prevent="submit">
        <h1>Inscription - Rustine</h1>
        <input v-model="email" type="email" placeholder="Email" required />
        <input v-model="mdp" type="password" placeholder="Mot de passe (8 caractères min.)" required minlength="8" />
        <p v-if="error">{{ error }}</p>
        <button type="submit">S'inscrire</button>
        <RouterLink to="/login">Déjà un compte ?</RouterLink>
    </form>
</template>