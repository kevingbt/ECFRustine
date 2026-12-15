<script setup lang="ts">
import { computed, onMounted, ref } from "vue"
import { listRdv } from "../api/rdv"
import { CRENEAUX, type Creneau, type Rdv } from "../types"

const date = ref(new Date().toLocaleDateString("sv-SE")) // AAAA-MM-JJ, à l'heure locale
const filtre = ref<Creneau | "">("")
const rdvs = ref<Rdv[]>([])
const loaded = ref(false)
const loading = ref(false)
const error = ref("")

const dateLisible = computed(() =>
    date.value
        ? new Date(`${date.value}T00:00`).toLocaleDateString("fr-FR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : "",
)

const rdvsAffiches = computed(() =>
    rdvs.value
        .filter((r) => !filtre.value || r.creneau === filtre.value)
        .sort((a, b) => a.creneau.localeCompare(b.creneau)),
)

async function load() {
    if (!date.value) return
    loading.value = true
    error.value = ""
    try {
        rdvs.value = await listRdv(date.value)
        loaded.value = true
    } catch (e) {
        error.value = (e as Error).message
    } finally {
        loading.value = false
    }
}

onMounted(load)
</script>

<template>
    <div class="mx-auto max-w-5xl p-4 sm:p-6">
        <h1 class="text-2xl font-bold text-slate-900">Admin Rustine</h1>
        <p class="mt-1 text-slate-600">Créneaux du {{ dateLisible }}</p>

        <div class="mt-6 grid gap-4 sm:grid-cols-2">
            <label class="block">
                <span class="mb-1 block text-sm font-medium text-slate-600">Rechercher une autre date</span>
                <input v-model="date" type="date" @change="load"
                    class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900" />
            </label>

            <label class="block">
                <span class="mb-1 block text-sm font-medium text-slate-600">Filtrer sur un créneau</span>
                <select v-model="filtre"
                    class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900">
                    <option value="">Tous les créneaux</option>
                    <option v-for="c in CRENEAUX" :key="c" :value="c">{{ c }}</option>
                </select>
            </label>
        </div>

        <p v-if="error" class="mt-6 rounded-lg bg-red-50 p-3 text-sm text-red-700">{{ error }}</p>
        <p v-else-if="loading" class="mt-6 text-slate-500">Chargement…</p>
        <p v-else-if="loaded && rdvsAffiches.length === 0" class="mt-6 text-slate-500">
            Aucun rendez-vous pour cette date ou ce créneau.
        </p>

        <ul v-else class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <li v-for="rdv in rdvsAffiches" :key="rdv.id"
                class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div class="flex items-center justify-between gap-2">
                    <span class=" px-1 text-sm font-semibold text-emerald-800">
                        {{ rdv.creneau }}
                    </span>
                    <span class="text-right text-sm text-slate-500">{{ rdv.prestation }}</span>
                </div>
                <p class="mt-3 font-semibold text-slate-900">{{ rdv.prenom }} {{ rdv.nom }}</p>
                <p class="break-all text-sm text-emerald-700">
                    {{ rdv.email }}
                </p>
            </li>
        </ul>
    </div>
</template>