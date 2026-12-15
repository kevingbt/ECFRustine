<script setup lang="ts">
import { listRdv } from "../api/rdv"
import { ref, onMounted, computed } from "vue"
import { CRENEAUX, type Rdv, type Creneau } from "../types"

const rdvs = ref<Rdv[]>([])
const filtre = ref<Creneau | "">("")
var date = new Date().toISOString().slice(0, 10)
const loaded = ref(false)

const rdvsAffiches = computed(() =>
    filtre.value ? rdvs.value.filter((r) => r.creneau === filtre.value) : rdvs.value,
)

async function load() {
    const list = await listRdv(date)
    if (list) rdvs.value = list
    loaded.value = true
}

onMounted(load)

</script>

<template>
    <h1>Admin Rustine</h1>
    <p>Créneaux du {{ date }}</p>
    <div>
        <p>Rechercher pour une autre date ?</p>
        <input type="date" v-model="date" @change="load" />
    </div>
    <div>
        <p>Filtrer sur un créneau ?</p>
        <select v-model="filtre" @change="load">
            <option value="">Tous les créneaux</option>
            <option v-for="c in CRENEAUX" :key="c" :value="c">
                {{ c }}
            </option>
        </select>
    </div>
    <ul>
        <li v-for="rdv in rdvsAffiches" :key="rdv.id">
            {{ rdv.nom }} {{ rdv.prenom }} - {{ rdv.email }} - {{ rdv.date }} - {{ rdv.creneau }} - {{ rdv.prestation }}
        </li>
    </ul>
    <p v-if="loaded && rdvs.length === 0">Aucun rendez-vous pour aujourd'hui.</p>
</template>