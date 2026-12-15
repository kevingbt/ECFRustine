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
  if (dispos[0] && !dispos.includes(form.creneau)) form.creneau = dispos[0]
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
  <h1>Bienvenue sur Rustine !</h1>
  <h2>Prendre rendez-vous :</h2>
  <form @submit.prevent="submit" class="grid gap-3 sm:grid-cols-2">
    <div>
      <p>Nom</p>
      <input v-model="form.nom" name="nom" required />
    </div>
    <div>
      <p>Prénom</p>
      <input v-model="form.prenom" name="prenom" required />
    </div>
    <div>
      <p>Email</p>
      <input v-model="form.email" name="email" type="email" required />
    </div>
    <div>
      <p>Date</p>
      <input v-model="form.date" name="date" type="date" required />
    </div>
    <div>
      <p>Créneau</p>
      <select v-model="form.creneau">
        <option v-for="creneau in creneaux" :key="creneau" :value="creneau">{{ creneau }}</option>
      </select>
    </div>
    <div>
      <p>Prestation</p>
      <input v-model="form.prestation" name="prestation" required />
    </div>
    <p v-if="error" class="rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:col-span-2">{{ error }}</p>
    <button type="submit">Réserver</button>
  </form>
</template>