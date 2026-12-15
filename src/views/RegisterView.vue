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
    <form @submit.prevent="submit" class="mx-auto mt-10 flex max-w-sm flex-col gap-4 px-4">
        <h1 class="text-2xl font-bold text-slate-900">Inscription - Rustine</h1>

        <input v-model="email" type="email" placeholder="Email" required
            class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900" />
        <input v-model="mdp" type="password" placeholder="Mot de passe (8 caractères min.)" required minlength="8"
            class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900" />

        <p v-if="error" class="rounded-lg bg-red-50 p-3 text-sm text-red-700">{{ error }}</p>

        <button type="submit" :disabled="loading"
            class="cursor-pointer rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50">
            {{ loading ? "Inscription…" : "S'inscrire" }}
        </button>

        <RouterLink to="/login" class="text-center text-sm text-emerald-700 hover:underline">
            Déjà un compte ?
        </RouterLink>
    </form>
</template>