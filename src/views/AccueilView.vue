<script setup lang="ts">
import { reactive, ref, watch } from "vue"
import type { NewRdv, Creneau } from "@/types"
import { getCreneaux, createRdv } from "../api/rdv"


const form = reactive<NewRdv>({
  nom: "",
  prenom: "",
  email: "",
  date: new Date().toLocaleDateString("sv-SE"),
  creneau: "09:00",
  prestation: ""
})

async function chargerCreneaux() {
  const dispos = await getCreneaux(form.date)
  creneaux.value = dispos
  if (dispos[0] && !dispos.includes(form.creneau)) form.creneau = dispos[0] //si le créneau sélectionné n'est plus disponible, on prend le premier disponible
}

const creneaux = ref<Creneau[]>();
const error = ref("")

async function submit() {
  error.value = ""
  try {
    const rdv = await createRdv(form.nom, form.prenom, form.email, form.date, form.creneau, form.prestation)
    alert(`Rendez-vous créé pour ${rdv.nom} ${rdv.prenom} le ${rdv.date} à ${rdv.creneau}`)
    Object.assign(form, { nom: "", prenom: "", email: "", prestation: "" }) //vide les champs du formulaire
  } catch (e) {
    error.value = (e as Error).message
  }
  await chargerCreneaux() //recharge les créneaux disponibles après la création d'un rendez-vous
}

watch(() => form.date, chargerCreneaux, { immediate: true })
</script>

<template>
  <div class="mx-auto max-w-2xl p-4 sm:p-6">
    <h1 class="text-2xl font-bold text-slate-900">Bienvenue sur Rustine !</h1>
    <h2 class="mt-1 text-slate-600">Prendre rendez-vous :</h2>

    <form @submit.prevent="submit" class="mt-6 grid gap-4 sm:grid-cols-2">
      <label class="block">
        <span class="mb-1 block text-sm font-medium text-slate-700">Nom</span>
        <input v-model="form.nom" name="nom" required
          class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900" />
      </label>

      <label class="block">
        <span class="mb-1 block text-sm font-medium text-slate-700">Prénom</span>
        <input v-model="form.prenom" name="prenom" required
          class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 " />
      </label>

      <label class="block sm:col-span-2">
        <span class="mb-1 block text-sm font-medium text-slate-700">Email</span>
        <input v-model="form.email" name="email" type="email" required
          class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 " />
      </label>

      <label class="block">
        <span class="mb-1 block text-sm font-medium text-slate-700">Date</span>
        <input v-model="form.date" name="date" type="date" required
          class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 " />
      </label>

      <label class="block">
        <span class="mb-1 block text-sm font-medium text-slate-700">Créneau</span>
        <select v-model="form.creneau"
          class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 ">
          <option v-for="creneau in creneaux" :key="creneau" :value="creneau">{{ creneau }}</option>
        </select>
      </label>

      <label class="block sm:col-span-2">
        <span class="mb-1 block text-sm font-medium text-slate-700">Prestation</span>
        <input v-model="form.prestation" name="prestation" required
          class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900" />
      </label>

      <p v-if="error" class="rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">{{ error }}</p>

      <button type="submit"
        class="cursor-pointer rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white sm:col-span-2">
        Réserver
      </button>
    </form>
  </div>
</template>